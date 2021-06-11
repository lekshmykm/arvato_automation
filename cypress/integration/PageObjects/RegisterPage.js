
class RegisterPage {
    Logintext() {
        return cy.get("#ap_email")
    }

    loginTextVerify() {
        this.Logintext().should('be.visible')
    }
}
export default RegisterPage