import { test, expect } from './fixtures.js';

for (const user of ['standard_user', 'problem_user']) {
  test.describe(`Pengujian user: ${user}`, () => {
    test(`urutkan harga termurah: ${user}`, async ({ loginPage, inventoryPage }) => {
      // Bug known issue pada problem_user: dropdown pengurutan harga (lohi) tidak mengubah urutan produk
      test.fail(user === 'problem_user', 'Bug: pengurutan harga termurah tidak berfungsi pada problem_user');

      await loginPage.goto();
      await loginPage.login(user, 'secret_sauce');
      await inventoryPage.sortBy('lohi');

      const teks = await inventoryPage.itemPrices.allTextContents();
      const harga = teks.map((t) => parseFloat(t.replace('$', '')));
      const urut = [...harga].sort((a, b) => a - b);
      expect(harga).toEqual(urut);
    });

    test(`checkout sampai Overview: ${user}`, async ({
      loginPage,
      inventoryPage,
      cartPage,
      checkoutPage,
    }) => {
      // Bug known issue pada problem_user: kolom Last Name menimpa kolom First Name sehingga gagal lanjut ke Overview
      test.fail(user === 'problem_user', 'Bug: form checkout tidak bisa lanjut ke Overview pada problem_user');

      await loginPage.goto();
      await loginPage.login(user, 'secret_sauce');
      await inventoryPage.addToCart('Sauce Labs Backpack');
      await inventoryPage.openCart();
      await cartPage.checkout();

      await checkoutPage.fillInformation({
        firstName: 'Budi',
        lastName: 'Santoso',
        postalCode: '28711',
      });
      await expect(checkoutPage.page).toHaveURL(/checkout-step-two\.html/);
    });
  });
}