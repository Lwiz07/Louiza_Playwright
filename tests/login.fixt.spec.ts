import { test, expect} from '../fixtures/pages';
import { CartePage } from './pages/CartePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InventoryPage } from './pages/InventoryPage';

test('connexion', async ({outilConnexion, outilInventory, outilCartePage, outilCheckout}) => {
    await outilConnexion.gotosaucedemo();
    await outilConnexion.login('standard_user', 'secret_sauce');
    await expect(outilConnexion.page).toHaveURL('https://www.saucedemo.com/inventory.html');

    await outilInventory.addBackpackToCart();
    await expect(outilInventory.cartBadge).toHaveText('1');

    await outilInventory.OpenCart();
    await expect(outilCartePage.items).toHaveCount(1);
    await outilCartePage.checkout();

    await outilCheckout.fillInformation('louiza','takka','12345');
    await outilCheckout.finish();

    await expect(outilCheckout.completeHeader).toHaveText('Thank you for your order!');
});
