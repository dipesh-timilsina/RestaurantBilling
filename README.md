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

## Business setup backup
After saving the business profile and adding menu items, open Settings & Backup and choose Download setup backup. Store the JSON file somewhere safe, such as a private cloud drive or USB drive. On another device, open MyEasyBill and choose Restore setup backup. Restore replaces permanent business setup but preserves local active bills and transaction history.

The backup deliberately excludes active orders, completed bills, daily reports and sales history. It is a file you manage yourself, not automatic cloud sync.

## Data and privacy
- IndexedDB in the browser is the live working storage. Clearing browser data can erase the local workspace, so keep the setup backup somewhere safe.
- No Google Sheets connection or external backup service is required.
- QR payment records the payment method; it does not verify payment automatically.
- Menu availability is manual. MyEasyBill does not track ingredient or item stock.

## Deploy
Import this repository into Vercel as a static site. Framework preset: Other. Build command: leave blank. Output directory: `.`.

## Local run
Serve the folder over localhost (VS Code Live Server or `python -m http.server 5500`). Service workers require localhost or HTTPS.
