import {expect  , defineConfig} from "@playwright/test"
import { Loctors  } from "../locators/locators"

export class LoginPage {
    constructor(page) {
        this.page = page
    }

    async gotologinPage() {
        
         await this.page.goto('https://www.saucedemo.com/')
    }

    //  Login with valid creadentials 
    async login(username, password) {
        await this.page.locator(Loctors.login_page.username).fill(username);
        await this.page.locator(Loctors.login_page.password).fill(password);
        await this.page.locator(Loctors.login_page.login_btn).click();

         await expect(this.page.locator(Loctors.login_page.app_logo)).toHaveText('Swag Labs');

        // await this.page.fill(Loctors.login_page.username , username)
    }

    async Invalid_login(username, password){
        await this.page.locator(Loctors.login_page.username).fill(username);
        await this.page.locator(Loctors.login_page.password).fill(password);
        await this.page.locator(Loctors.login_page.login_btn).click();

       await expect(this.page.locator(Loctors.login_page.error_message)).toHaveText('Epic sadface: Username and password do not match any user in this service');
    }

     async Empty_login(username, password){
        await this.page.locator(Loctors.login_page.username).fill(username);
        await this.page.locator(Loctors.login_page.password).fill(password);
        await this.page.locator(Loctors.login_page.login_btn).click();

       await expect(this.page.locator(Loctors.login_page.empty_Errormessage)).toHaveText('Epic sadface: Username is required');
    }

}