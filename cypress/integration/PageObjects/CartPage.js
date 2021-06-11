
class CartPage {
    checkOutButton() {
        return cy.get('input[name="proceedToRetailCheckout"]')
    }
    cartButton(){
        return cy.get("#nav-cart-count")
    }

    priceofItem(){
        return  cy.get('[data-name="Active Items"] .sc-product-price').eq(1)
    }
    

    clickcheckOutCart() {
        this.checkOutButton().click()
    }
    clickCartButton() {
        this.cartButton().click()
    }
    getpriceOfItem1(){
        var abc
        this.priceofItem().invoke('text')
            .then((txt)=>{
                abc=parseFloat(txt.replace(/[€,]+/g,""))
                cy.log(abc)
            })   
        
        ///[^0-9.-]+/g,""
        
        
        // .then(text => +text.replace(' €', '').trim())
        //     abc = text
        //     cy.log(abc)

          }
        

    }

export default CartPage