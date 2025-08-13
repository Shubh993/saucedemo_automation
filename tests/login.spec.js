import  {test , expect }  from "@playwright/test"
import {LoginPage} from "../Page/loginPage"

let loginPage;
test.beforeEach(async ({page})=>{
 loginPage = new LoginPage(page) 
await loginPage.gotologinPage()
})


//Login with valid credentials
test("Login with Valid credentials" ,  async ( {page}) =>{

await loginPage.login('standard_user' , 'secret_sauce') 
//  await page.waitForTimeout(5000);
})




//Login with Invalid Credentials
test("Login with Invalid credentials"  ,  async ( {page}) =>{

await loginPage.Invalid_login('locked_out_user' , 'secret_sauces') 
await page.waitForTimeout(5000)

 
})

// empty login
test("Login with empty credentials"  ,  async ( {page}) =>{

await loginPage.Empty_login('','') 
await page.waitForTimeout(5000)

 
})
