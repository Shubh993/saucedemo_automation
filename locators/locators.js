export const Loctors = {
    login_page: {
        //invalid credentials
        username: "#user-name",
        password: "#password ",
        login_btn: "#login-button",
        app_logo: "//div[@class='app_logo']",
        error_message: "//div[@class='error-message-container error']//h3",
        empty_Errormessage:"//div[@class='error-message-container error']//h3"

    },
    addTocart :{
          addtocartbtn: '#add-to-cart-sauce-labs-backpack',
          removeCartbtn: "#remove-sauce-labs-backpack",
          all_productlist:'.inventory_item_name',
           add_product: '.shopping_cart_badge'

    },
    cart_page:{
       cart_icon :'.shopping_cart_link',
       item: '.inventory_item_name',
       checkout_btn : '#checkout',
       first_name : '#first-name',
       last_name: '#last-name',
       postal_code : '#postal-code',
       continue_btn:'#continue' ,
       finish : '#finish'
    }
}