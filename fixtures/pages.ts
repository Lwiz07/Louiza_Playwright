//import { test as base } from '@playwright/test';   
import { test as base } from 'playwright-bdd';   

import { LoginPage } from '../tests/pages/LoginPage';   
import { InventoryPage } from '../tests/pages/InventoryPage';
import { CartePage } from '../tests/pages/CartePage';
import { CheckoutPage } from '../tests/pages/CheckoutPage';

// 1. Liste des fixtures 
type fixtures = {
    outilConnexion : LoginPage;
    outilInventory : InventoryPage;
    outilCartePage : CartePage;
    outilCheckout : CheckoutPage;
}

// 2. On etend le test de Playwright 
export const test = base.extend<fixtures>({
    outilConnexion : async ({page}, use) => {
        await use(new LoginPage( page ));
    },
    outilInventory : async ({page}, use) => {
        await use(new InventoryPage (page))
    },
    outilCartePage : async ({page}, use) => { 
        await use(new CartePage(page))
    },
    outilCheckout : async ({page}, use) => {
        await use(new CheckoutPage(page))
    }
});

// 3. On ré-exporte expect pour tout importer d'ici 
export {expect} from '@playwright/test';