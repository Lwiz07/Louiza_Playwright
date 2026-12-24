import {test, expect} from '@playwright/test';
test ('la page de connexion s\'affiche', async ({page}) => {
  await page.goto('http://saucedemo.com/');
  await expect(page).toHaveTitle(/Swag Labs/);
})