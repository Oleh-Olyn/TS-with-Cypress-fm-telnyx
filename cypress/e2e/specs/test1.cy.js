import mainPage from "../pages/mainPage";
import signUpPage from "../pages/signUpPage";

describe("Checking populate Sign Up form with valid data", () => {
  it("test1", () => {
    cy.fixture("user").then((user) => {
      cy.visit("/");

      mainPage.clickSignUp();
      cy.url().should("eq", "https://telnyx.com/sign-up");
      signUpPage.populateCompanyEmailFld(user.companyEmail);
      signUpPage.element.companyEmail().should("have.value", user.companyEmail);
      signUpPage.populateFirstNameFld(user.firstName);
      signUpPage.element.firstName().should("have.value", user.firstName);
      signUpPage.populateLastNameFld(user.lastName);
      signUpPage.element.lastName().should("have.value", user.lastName);
      signUpPage.populatePasswordFld(user.password);
      signUpPage.element.password().should("have.value", user.password);
      signUpPage.checkSignUpTermsCheck();
      signUpPage.element.signUpTermsCheck().should("be.checked");
      signUpPage.checksignUpMarketingCheck();
      signUpPage.element.signUpMarketingCheck().should("be.checked");
    });
  });
});
