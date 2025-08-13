import {test , expect} from '@playwright/test'
import {LoginPage} from "../Page/loginPage"
import {AddCartPage} from '../Page/addtocart'
import {CartPage} from '../Page/cart_flow'

test('view cart page and payment ' , async ({page}) =>{
      const  loginPage = new LoginPage(page) 
    await loginPage.gotologinPage()
    await loginPage.login('standard_user' , 'secret_sauce') 
    
    const addtocart = new AddCartPage(page)
    await addtocart.product_list()

    const Cartpage =new CartPage(page)
    await Cartpage.cart_page()
})