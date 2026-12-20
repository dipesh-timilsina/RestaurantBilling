# MyEasyBill

A local-first café and restaurant billing workspace built with plain HTML, CSS and JavaScript. No account or paid service is required for the core app.

## Deploy
Import this repository into Vercel as a static site. Framework preset: **Other**. Build command: leave blank. Output directory: `.`.

## Included in this release
- Business profile and configurable tables
- Menu item add/edit/delete, price, stock and availability
- Table orders with stock reservation on adding items
- Stock restoration when removing order lines or cancelling an order
- Cash and QR payment method recording (QR is recorded as a payment type; no gateway or automatic verification)
- Bill printing and browser Save as PDF
- Daily sales, cash/QR breakdown, item-wise sales and transaction report
- New Day confirmation; blocks reset while active orders exist; clears only daily transactions
- JSON workspace transfer file and one-time share link using URL fragment
- IndexedDB persistence and PWA shell caching for offline reopening

## Important limitations
- All business data is stored locally in this browser. The transfer link is a snapshot encoded in the URL fragment, not hosted temporary storage. Anyone receiving the link can import that snapshot. Use the JSON file for large workspaces or image-heavy data. QR-code generation for transfer is not included in this build.
- Google Sheets synchronization is not implemented. No transaction history or daily sales data is sent to Sheets. A secure Google connection requires a separately configured authenticated integration; do not paste credentials into client-side code.
- Logo and payment QR image uploads are not yet part of this expanded release. QR payment means recording that the customer paid by QR, not verifying the payment.
- This is a single-device local-first workspace, not live multi-device synchronization. A transfer is a one-time copy; subsequent edits do not sync between devices.
- Stock is deducted when items are added to an active order, restored when removed/cancelled, and retained after payment. Completed bills preserve item name and price snapshots.

## Local run
Serve the folder over localhost (VS Code Live Server or `python -m http.server 5500`). Service workers require localhost or HTTPS.
