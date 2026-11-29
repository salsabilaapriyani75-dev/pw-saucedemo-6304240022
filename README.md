# Otomasi Pengujian dengan Playwright

![Playwright Tests](https://github.com/salsabilaapriyani75-dev/pw-saucedemo-6304240022/actions/workflows/playwright.yml/badge.svg)

Test E2E untuk aplikasi Swag Labs (https://www.saucedemo.com) memakai Playwright dan GitHub Actions.

## Cara menjalankan di lokal

1. Pasang dependensi: `npm install`
2. Pasang browser: `npx playwright install`
3. Jalankan semua test: `npx playwright test`
4. Buka report: `npx playwright show-report`

## Struktur folder

- `pages/` — Page Object Model (`LoginPage.js`, `InventoryPage.js`, `CartPage.js`, `CheckoutPage.js`)
- `tests/` — File skenario pengujian (`01-login-pertama.spec.js`, `login.spec.js`, `checkout.spec.js`, `keranjang.spec.js`, `problem-user.spec.js`, dan `fixtures.js`)
- `.github/workflows/` — Konfigurasi CI GitHub Actions (`playwright.yml`)
- `playwright.config.js` — Konfigurasi Playwright dan proyek lintas browser (`chromium`, `firefox`, `webkit`)