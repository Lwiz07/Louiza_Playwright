import {test, expect} from '@playwright/test';
import {LoginPage} from './pages/LoginPage';
import {InventoryPage} from './pages/InventoryPage';
import {CartePage} from './pages/CartePage';

test.describe('Tests de connexion', () => {

        test('ajouter et consulter le panier', async ({page}) => {

            const loginPage = new LoginPage(page);
            const inventoryPage = new InventoryPage(page);
            const cartePage = new CartePage(page);

            // Connexion
            await loginPage.gotosaucedemo();
            await loginPage.login('standard_user', 'secret_sauce');

            // Verfier qu'on est sur la page d'inventaire
            await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
            await expect(page.locator('.title')).toHaveText('Products');

            // Ajouter un article au panier
            await inventoryPage.addBackpackToCart();
            await expect(inventoryPage.cartBadge).toHaveText('1');

            // Consulter le panier
            await inventoryPage.OpenCart();
            await expect(cartePage.items).toHaveCount(1);
            // Vérifier que le bouton de checkout est présent
            await expect(cartePage.checkoutButton).toBeVisible();
            await expect(cartePage.checkoutButton).toHaveText('Checkout');
            await cartePage.checkout();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
            await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
            await page.locator('#first-name').fill('Louiza');
            await page.locator('#last-name').fill('TAKKA');
            await page.locator('#postal-code').fill('93420');
            await page.locator('#continue').click();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
            await expect(page.locator('.title')).toHaveText('Checkout: Overview');
            await page.locator('#finish').click();
            await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
            await expect(page.locator('.title')).toHaveText('Checkout: Complete!'); 
            await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
        });
    })