import { expect, defineConfig } from "@playwright/test"
import { Loctors } from "../locators/locators"

export class CartPage {
    constructor(page) {
        this.page = page
    }


    async cart_page() {
        await this.page.locator(Loctors.cart_page.cart_icon).click()
        //  const cart_item =   await this.page.locator(Loctors.cart_page.items).textContent()
        //  await expect(product_name).tobe(cart_item)
        await this.page.locator(Loctors.cart_page.checkout_btn).click()
        await this.page.locator(Loctors.cart_page.first_name).fill('test')
        await this.page.locator(Loctors.cart_page.last_name).fill('user')
        await this.page.locator(Loctors.cart_page.postal_code).fill('Test234')
        await this.page.locator(Loctors.cart_page.continue_btn).click()
        await this.page.locator(Loctors.cart_page.finish).click()
    }




}