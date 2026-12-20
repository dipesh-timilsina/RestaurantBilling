# MyEasyBill

A lightweight, local-first café and restaurant billing system built with plain HTML, CSS and JavaScript.

## Features
- Business profile, logo, payment QR image and configurable tables.
- Menu items with only a name, price and manually controlled availability.
- No inventory or stock quantity tracking.
- Table-based active bills with line quantities, cash/QR payment recording and bill printing.
- Daily sales, cash/QR breakdown, item-wise sales and transaction reports.
- Downloadable business setup backup containing profile, menu, prices, availability, tables, logo and payment QR.
- Restore a setup backup on another device without overwriting that device's active bills or transaction history.
- IndexedDB local persistence and PWA shell caching for offline reopening.

## Optional Google Drive full backup

Owners can optionally connect Google Drive from Settings & Backup. Configure a Google OAuth Web Client ID for this Vercel domain and authorize the Drive file scope. MyEasyBill creates a MyEasyBill Backups folder and maintains one MyEasyBill Full Backup.json file. It includes the full local workspace: business profile and settings, menu, tables, active/occupied table bills, completed transactions, daily records, logo and payment QR. Backups are queued after local saves and require an active internet connection and valid Google authorization. Reconnect after reloading the app or when the access token expires. A manual Backup now action is also available.

Restore replaces the current device complete workspace, so confirm carefully. Keep the existing downloadable setup backup as an additional fallback. Google Drive API usage and the owner Drive storage quotas apply. This feature is for one employee operating one active device; it is not multi-device live collaboration.

Google Cloud setup: Create a Google Cloud project, enable the Google Drive API, configure the OAuth consent screen, create an OAuth 2.0 Web application client, and add the deployed MyEasyBill origin (for example https://myeasybill.vercel.app) under Authorized JavaScript origins. Paste the Web Client ID into Settings & Backup. Do not create or expose a client secret in the frontend.

## Business setup backup
After saving the business profile and adding menu items, open Settings & Backup and choose Download setup backup. Store the JSON file somewhere safe, such as a private cloud drive or USB drive. On another device, open MyEasyBill and choose Restore setup backup. Restore replaces permanent business setup but preserves local active bills and transaction history.

The backup deliberately excludes active orders, completed bills, daily reports and sales history. It is a file you manage yourself, not automatic cloud sync.

## Data and privacy
- IndexedDB in the browser is the live working storage. Clearing browser data can erase the local workspace, so keep the setup backup somewhere safe.
- Google Drive backup is optional; users who do not connect it continue using local IndexedDB storage.
- QR payment records the payment method; it does not verify payment automatically.
- Menu availability is manual. MyEasyBill does not track ingredient or item stock.

## Deploy
Import this repository into Vercel as a static site. Framework preset: Other. Build command: leave blank. Output directory: `.`.

## Local run
Serve the folder over localhost (VS Code Live Server or `python -m http.server 5500`). Service workers require localhost or HTTPS.
