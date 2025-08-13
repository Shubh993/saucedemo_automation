import  {test , expect }  from "@playwright/test"
import {LoginPage} from "../Page/loginPage"
import {AddCartPage} from '../Page/addtocart'

// let loginPage;
// test.beforeEach(async ({page})=>{
 

// })

test('login first ' , async ({page})=>{

  const  loginPage = new LoginPage(page) 
await loginPage.gotologinPage()
await loginPage.login('standard_user' , 'secret_sauce') 

const addtocart = new AddCartPage(page)
await addtocart.product_list()
 
})

   



