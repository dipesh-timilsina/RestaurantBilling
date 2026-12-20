// MyEasyBill Google Sheets bridge. Bind this Apps Script project to your target spreadsheet.
// Replace this value with a long random secret and enter the SAME value in MyEasyBill.
const API_KEY = "REPLACE_WITH_A_LONG_RANDOM_SECRET";
const TAB_NAME = "MyEasyBill Backup";
const CHUNK_SIZE = 45000; // Stay below Google Sheets' per-cell character limit.

function doGet(e) {
  const p = (e && e.parameter) || {};
  const callback = String(p.callback || "");
  let result;
  try {
    authorize_(p.key);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss || p.sheetId !== ss.getId()) throw new Error("This Apps Script is not bound to the Google Sheet link entered in MyEasyBill.");
    const sheet = getSheet_();
    if (p.action === "ping") {
      result = { ok: true, sheetName: SpreadsheetApp.getActiveSpreadsheet().getName(), spreadsheetUrl: SpreadsheetApp.getActiveSpreadsheet().getUrl() };
    } else if (p.action === "status") {
      result = { ok: true, updatedAt: getMeta_(sheet, "updatedAt") };
    } else if (p.action === "load") {
      const raw = readPayload_(sheet);
      result = raw ? { ok: true, state: JSON.parse(raw) } : { ok: false, error: "No MyEasyBill backup exists in this sheet yet." };
    } else {
      result = { ok: false, error: "Unknown action." };
    }
  } catch (err) {
    result = { ok: false, error: String(err && err.message || err) };
  }
  const body = JSON.stringify(result);
  if (callback && /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(callback)) {
    return ContentService.createTextOutput(callback + "(" + body + ");").setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    authorize_(body.key);
    if (body.action !== "save") throw new Error("Unknown action.");
    const activeId = SpreadsheetApp.getActiveSpreadsheet().getId();
    if (body.sheetId !== activeId) throw new Error("This Apps Script is not bound to the Google Sheet link entered in MyEasyBill.");
    const state = body.state;
    if (!state || state.format !== "MyEasyBillPermanentData" || state.version !== 1 || !state.profile || !Array.isArray(state.menu) || !Array.isArray(state.tables)) throw new Error("Invalid MyEasyBill permanent-data payload.");
    const sheet = getSheet_();
    const raw = JSON.stringify(state);
    const rows = [["updatedAt", new Date().toISOString()], ["format", state.format], ["version", String(state.version)]];
    for (let i = 0; i < raw.length; i += CHUNK_SIZE) rows.push(["data_" + Math.floor(i / CHUNK_SIZE), raw.slice(i, i + CHUNK_SIZE)]);
    sheet.clearContents();
    sheet.getRange(1, 1, rows.length, 2).setValues(rows);
    sheet.setFrozenRows(0);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err && err.message || err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function authorize_(key) {
  if (!API_KEY || API_KEY === "REPLACE_WITH_A_LONG_RANDOM_SECRET" || key !== API_KEY) throw new Error("Access denied. Check the connection key configured in Apps Script.");
}
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Open this Apps Script from the target Google Sheet using Extensions → Apps Script.");
  let sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) sheet = ss.insertSheet(TAB_NAME);
  return sheet;
}
function getMeta_(sheet, key) {
  const values = sheet.getRange(1, 1, Math.max(sheet.getLastRow(), 1), 2).getValues();
  for (let i = 0; i < values.length; i++) if (values[i][0] === key) return values[i][1] || null;
  return null;
}
function readPayload_(sheet) {
  const count = sheet.getLastRow();
  if (!count) return null;
  const rows = sheet.getRange(1, 1, count, 2).getValues();
  const chunks = rows.filter(r => String(r[0]).indexOf("data_") === 0).sort((a, b) => Number(String(a[0]).slice(5)) - Number(String(b[0]).slice(5)));
  return chunks.length ? chunks.map(r => r[1]).join("") : null;
}
