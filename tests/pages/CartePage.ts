import {Page, Locator} from '@playwright/test';

export class CartePage {
    // Attributs : ce que l'objet possède
    page : Page;
    items : Locator;
    checkoutButton : Locator;

constructor(page : Page) {
    this.page = page;
    this.items = page.locator('.title');
    this.checkoutButton = page.locator('#checkout');
}  
async checkout(){
    await this.checkoutButton.click();
}
}
