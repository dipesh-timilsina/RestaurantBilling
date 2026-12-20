# Connect MyEasyBill to Google Sheets

This integration uses a small Google Apps Script attached to your own spreadsheet. It does not require a paid server.

## 1. Create the spreadsheet and script
1. Create a new Google Sheet (or open the sheet you want to use).
2. From that sheet choose **Extensions → Apps Script**.
3. Replace the editor contents with the complete code from [Code.gs](Code.gs), then Save.
4. In the first lines, replace `REPLACE_WITH_A_LONG_RANDOM_SECRET` with a long random password (at least 32 random characters). Keep it private.

## 2. Deploy the web app
1. Click **Deploy → New deployment**.
2. Select **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. The script still checks your private access key on every request. Do not remove that check or share the key.
5. Deploy, approve Google's authorization prompt, and copy the Web app URL ending in `/exec`.

## 3. Connect MyEasyBill
1. Open MyEasyBill → **Settings & Transfer**.
2. Paste the spreadsheet's URL into **Google Sheet link**.
3. Paste the deployed URL into **Apps Script Web App URL**.
4. Paste the same random secret from Code.gs into **Connection key**.
5. Choose **Save connection**, then **Test connection**.
6. Choose **Sync permanent data** to upload the current business profile, menu, stock, availability, and table setup.

The script creates a tab named **MyEasyBill Backup** in that spreadsheet. It stores the snapshot as text chunks so image data can be retained without exceeding an individual cell's size limit.

## 4. Restore on another device
Set up the same spreadsheet, endpoint URL and key in MyEasyBill on the other device, then choose **Restore from Sheet**. Review the confirmation carefully. It replaces the profile/menu/stock/table setup on that device, but keeps that device's active bills and daily transaction history.

## Important
- Sync is manual; it does not continuously sync changes between devices. Run **Sync permanent data** after changing permanent business information.
- Daily bills, active orders, completed transactions, daily totals and reports are never uploaded.
- The spreadsheet and Apps Script are owned and controlled by your Google account. Anyone who obtains both the web app URL and secret can access the backup, so protect the key.
- If you edit Code.gs after deployment, create a new deployment version (Deploy → Manage deployments → Edit → New version).
- A restore is a replacement of permanent data, not a merge. Sync from the device containing the latest correct data before restoring elsewhere.
