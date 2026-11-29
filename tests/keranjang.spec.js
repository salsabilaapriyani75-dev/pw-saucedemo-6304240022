import { test, expect } from './fixtures.js';

test.describe('Keranjang & pengurutan', () => {
  test('hapus produk dari keranjang', async ({ loggedIn, inventoryPage, cartPage }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();
    await expect(cartPage.items).toHaveText(['Sauce Labs Backpack']);

    await cartPage.removeItem('Sauce Labs Backpack');
    await expect(cartPage.items).toHaveCount(0);
  });

  test('urutkan nama dari Z ke A', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('za');
    const names = await inventoryPage.itemNames.allTextContents();
    const expected = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expected);
  });

  test('urutkan harga dari tertinggi', async ({ loggedIn, inventoryPage }) => {
    await inventoryPage.sortBy('hilo');
    const priceTexts = await inventoryPage.itemPrices.allTextContents();
    const prices = priceTexts.map((p) => parseFloat(p.replace('$', '')));
    const expected = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expected);
  });
});