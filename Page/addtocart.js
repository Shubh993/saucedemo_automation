import { expect, defineConfig } from "@playwright/test"
import { Loctors } from "../locators/locators"

export class AddCartPage {
    constructor(page) {
        this.page = page
    }
    async product_list() {

        // const all_products = await this.page.$$(Loctors.addTocart.all_productlist);
        // console.log(all_products)
          
        await this.page.locator(Loctors.addTocart.addtocartbtn).click()
        await this.page.waitForTimeout(3000);

        const remove_btn = await this.page.locator(Loctors.addTocart.removeCartbtn)
        await expect(remove_btn).toBeVisible()

      
        // await this.page.locator(Loctors.addTocart.removeCartbtn).click()
        // await this.page.waitForTimeout(3000);
    }


}