import {Page, Locator} from '@playwright/test';

export class InventoryPage {
    // Attributs : ce que l'objet possède
    page : Page;
    title : Locator;
    cartBadge : Locator;
    cartLink : Locator;
    texte : Locator;

constructor(page : Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
    // this.priceName = page.locator('.inventory_item_price');
    this.texte = page.locator('.inventory_item_price').first();}

async addBackpackToCart() {
    await this.page.locator('#add-to-cart-sauce-labs-backpack').click();
}
async OpenCart() {
    await this.cartLink.click();
}
}