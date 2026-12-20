# Restaurant Billing

Stage 1 foundation for an account-free restaurant billing and stock-management web app.

## Run locally

Use VS Code Live Server, or run `python -m http.server 5500` in this folder and visit http://localhost:5500.

## Included
- First-time business profile setup
- Restaurant/café/hotel type, address, contact and currency
- Optional logo and payment QR image (each limited to 2 MB)
- Configurable table creation
- IndexedDB persistence and profile editing
- Responsive dashboard and settings screen

## Deployment
Import this repository into Vercel. It is a static site; no build command is needed and the output directory is the repository root.

## Planned next stages
Menu and stock management, table billing, payment completion/cancellation, daily PDF, Google Sheets backup for permanent data only, and QR/file/shareable-link device transfer.

Data is currently stored in the browser on this device. Do not clear site data while using it. Device transfer and cloud backup are not implemented yet.