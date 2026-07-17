import mainPage from "../pages/mainPage";
import signUpPage from "../pages/signUpPage";

describe("Checking fields on Sign Up form", () => {
  it("test6", () => {
    cy.visit("/");

    mainPage.clickSignUp();
    cy.url().should("eq", "https://telnyx.com/sign-up");

    signUpPage.element.companyEmail().should("be.visible");
    signUpPage.element
      .companyEmailLabel()
      .should("contain.text", "Company email");

    signUpPage.element.firstName().should("be.visible");
    signUpPage.element.firstNameLabel().should("contain.text", "First name");

    signUpPage.element.lastName().should("be.visible");
    signUpPage.element.lastNameLabel().should("contain.text", "Last name");

    signUpPage.element.password().should("be.visible");
    signUpPage.element.passwordLabel().should("contain.text", "Password");

    signUpPage.element.signUpTermsCheck().should("be.visible");
    signUpPage.element
      .signUpTermsLabel()
      .should("contain.text", "I agree to Telnyx's Terms & Conditions");

    signUpPage.element.signUpMarketingCheck().should("be.visible");
    signUpPage.element
      .signUpMarketingLabel()
      .should(
        "contain.text",
        "I want to receive marketing emails from Telnyx.",
      );

    signUpPage.element.signUpBtn().should("be.visible");
  });
});
