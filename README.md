# MyEasyBill

A local-first café and restaurant billing workspace built with plain HTML, CSS and JavaScript. No account or paid service is required for the core app.

## Deploy
Import this repository into Vercel as a static site. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.

## Included
- Business profile, logo, payment QR image and configurable tables
- Menu item add/edit/delete, price, stock and availability
- Searchable item entry for table orders
- Stock reservation when items are added; stock restoration when lines are removed or orders are cancelled
- Cash and QR payment method recording (no gateway or automatic verification)
- Bill printing with business logo and payment QR; browser Save as PDF
- Daily sales, cash/QR breakdown, item-wise sales and transaction report
- New Day confirmation; blocks reset while orders contain items; clears daily transactions while retaining profile, menu and stock
- JSON workspace transfer file and shareable snapshot link using a URL fragment
- IndexedDB persistence and PWA shell caching for offline reopening
- Responsive desktop, tablet and mobile layout with custom MyEasyBill branding and favicon

## Important limitations
- Business data is stored locally in each browser. The transfer link is a snapshot encoded in the URL fragment, not hosted temporary storage. Anyone receiving the link can import that snapshot. Use the JSON file for large workspaces or image-heavy data. QR-code generation for transfer is not included.
- Google Sheets synchronization is not implemented. No transaction history or daily sales data is sent to Sheets. A secure Google connection requires a separately configured authenticated integration; do not paste credentials into client-side code.
- QR payment means recording that the customer paid by QR, not verifying the payment.
- This is a single-device local-first workspace, not live multi-device synchronization. A transfer is a one-time copy; subsequent edits do not sync between devices.
- Stock is deducted when items are added to an active order, restored when removed/cancelled, and retained after payment. Completed bills preserve item name and price snapshots.

## Local run
Serve the folder over localhost (VS Code Live Server or `python -m http.server 5500`). Service workers require localhost or HTTPS.


## Google Sheets permanent-data backup
- In Settings, connect a Google Sheet URL, its bound Apps Script Web App URL, and the shared access key.
- Follow [Google Sheets setup](GOOGLE_SHEETS_SETUP.md) to create the script and configure the key.
- Sync is manual and uploads only business profile, menu, stock, availability, and table setup. It excludes active bills, completed transactions, daily totals, reports, and local Google connection settings.
- Restore replaces permanent business data but preserves the current device's active bills and transaction history.
- The browser sends writes through a no-CORS request and verifies them with a JSONP read. Use only your own sheet and keep the access key private.
