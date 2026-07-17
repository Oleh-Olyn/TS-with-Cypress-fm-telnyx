class SignUpPage {
  element = {
    companyEmail: () => cy.get("#sign-up-email"),
    companyEmailLabel: () => cy.get('label[for="sign-up-email"]'),
    firstName: () => cy.get("#sign-up-first-name"),
    firstNameLabel: () => cy.get('label[for="sign-up-first-name"]'),
    lastName: () => cy.get("#sign-up-last-name"),
    lastNameLabel: () => cy.get('label[for="sign-up-last-name"]'),
    password: () => cy.get("#sign-up-password"),
    passwordLabel: () => cy.get('label[for="sign-up-password"]'),
    signUpTermsCheck: () => cy.get("#sign-up-terms"),
    signUpTermsLabel: () => cy.get('label[for="sign-up-terms"]'),
    signUpMarketingCheck: () => cy.get("#sign-up-marketing"),
    signUpMarketingLabel: () => cy.get('label[for="sign-up-marketing"]'),
    singUpEmailMessage: () => cy.get("#sign-up-email_message"),
    signUpBtn: () => cy.get('button[type="submit"]'),
  };

  populateCompanyEmailFld(companyEmail) {
    this.element.companyEmail().type(companyEmail);
  }

  populateFirstNameFld(firstName) {
    this.element.firstName().type(firstName);
  }

  populateLastNameFld(lastName) {
    this.element.lastName().type(lastName);
  }

  populatePasswordFld(password) {
    this.element.password().type(password);
  }

  checkSignUpTermsCheck() {
    this.element.signUpTermsCheck().check();
  }

  checksignUpMarketingCheck() {
    this.element.signUpMarketingCheck().check();
  }

  populateInvalidEmailFld(companyEmail) {
    this.element.companyEmail().clear().type(companyEmail).blur();
  }
}

export default new SignUpPage();
