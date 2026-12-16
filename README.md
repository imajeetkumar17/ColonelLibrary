# Colonel's Library & Study Circle (PWA)

A responsive Progressive Web App (PWA) built with HTML, CSS, and vanilla JavaScript for **Colonel's Library & Study Circle**, designed for deployment on **GitHub Pages**.

## Key Features
- **Responsive Across Devices:** Adapts to desktop, tablet, and mobile screens while keeping the library theme, colors, and typography consistent.
- **PWA Support (`manifest.json` & `sw.js`):** Supports app installation on supported devices and caches core assets for faster repeat loads.
- **Smart Install Button Visibility:** Shows the install button on web browsers when installable, and hides it automatically when running in standalone/installed app mode.
- **Seat Registration & Print Workflow (`registration.html`, `registration.css`, `registration.js`):**
  - Student profile photo and government ID upload validation (up to 20 MB per file).
  - State, District, and City/Town selection with "Same as Present Address" sync.
  - Fixed shift plans and customizable study slots (4, 5, 8, or 12 hours between 7:00 AM and 11:00 PM).
  - Live registration preview, WhatsApp enquiry shortcut, local browser record backup, and browser-native printing (`window.print()`) with `@media print` layout.

## Project Structure (GitHub Pages)
- `index.html`, `style.css`, `main.js` — Main landing page, carousel, navigation, and PWA install handling.
- `registration.html`, `registration.css`, `registration.js` — Student admission/registration form, preview, and print sheet.
- `manifest.json`, `sw.js` — Web app manifest and service worker.
- `icon-192.png`, `icon-512.png`, and image assets — App icons and gallery/branch visuals.

## Local Backend Note
- `app.py` (Flask) is strictly for local development/testing and is **not** uploaded to GitHub Pages.
