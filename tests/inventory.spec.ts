import {test, expect} from '@playwright/test';
import {LoginPage} from './pages/LoginPage';
import {InventoryPage} from './pages/InventoryPage';
import {priceToNumber} from '../helpers/price';



test.describe('Tests de connexion', () => {

        test('exo', async ({page}) => {

            const loginPage = new LoginPage(page);
            const inventoryPage = new InventoryPage(page);
            // const cartePage = new CartePage(page);
            // const checkOutPage = new CheckoutPage(page)
            // Connexion
            await loginPage.gotosaucedemo();
            await loginPage.login('standard_user', 'secret_sauce');
            
            const texte = await inventoryPage.texte.textContent();
            const prix = priceToNumber(texte || '');
            expect(prix).toBeLessThan(50);
            });
        });
    