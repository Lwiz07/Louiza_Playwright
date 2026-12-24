import {test, expect} from '@playwright/test';
import {LoginPage} from './pages/LoginPage';
import {InventoryPage} from './pages/InventoryPage';
import {CartePage} from './pages/CartePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { uniqueName,uniquefirstName, randomPostalCode } from '../helpers/random';


test.describe('Tests de connexion', () => {

        test('ajouter et consulter le panier', async ({page}) => {

            const loginPage = new LoginPage(page);
            const inventoryPage = new InventoryPage(page);
            const cartePage = new CartePage(page);
            const checkOutPage = new CheckoutPage(page)
            // Connexion
            await loginPage.gotosaucedemo();
            await loginPage.login('standard_user', 'secret_sauce');
            await inventoryPage.addBackpackToCart();
            await inventoryPage.OpenCart();
            await cartePage.checkout();
            // await page.locator('#first-name').fill('Louiza');
            // await page.locator('#last-name').fill('TAKKA');
            // await page.locator('#postal-code').fill('93420');
            // await page.locator('#continue').click();
            await checkOutPage.fillInformation(uniqueName('louiza'),uniquefirstName('takka'),randomPostalCode())
            await checkOutPage.finish();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
            await expect(page.locator('.title')).toHaveText('Checkout: Complete!'); 
            await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
        });
        });
    