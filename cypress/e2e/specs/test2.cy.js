import mainPage from "../pages/mainPage";
import signUpPage from "../pages/signUpPage";

describe("Checking populate Sign Up form with invalid email", () => {
  it("test2", () => {
    cy.fixture("user").then((user) => {
      cy.visit("/");

      mainPage.clickSignUp();
      cy.url().should("eq", "https://telnyx.com/sign-up");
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

      signUpPage.populateInvalidEmailFld(user.ivalidEmail1);
      signUpPage.element.companyEmail().should("have.value", user.ivalidEmail1);
      signUpPage.element
        .singUpEmailMessage()
        .should("be.visible")
        .and("contain.text", "Please enter a valid email address.");

      signUpPage.populateInvalidEmailFld(user.ivalidEmail2);
      signUpPage.element.companyEmail().should("have.value", user.ivalidEmail2);
      signUpPage.element
        .singUpEmailMessage()
        .should("be.visible")
        .and("contain.text", "Please enter a valid email address.");

      signUpPage.populateInvalidEmailFld(user.ivalidEmail3);
      signUpPage.element.companyEmail().should("have.value", user.ivalidEmail3);
      signUpPage.element
        .singUpEmailMessage()
        .should("be.visible")
        .and("contain.text", "Please enter a valid email address.");

      signUpPage.populateInvalidEmailFld(user.ivalidEmail4);
      signUpPage.element.companyEmail().should("have.value", user.ivalidEmail4);
      signUpPage.element
        .singUpEmailMessage()
        .should("be.visible")
        .and("contain.text", "Please enter a valid email address.");

      signUpPage.populateInvalidEmailFld(user.ivalidEmail5);
      signUpPage.element.companyEmail().should("have.value", user.ivalidEmail5);
      signUpPage.element
        .singUpEmailMessage()
        .should("be.visible")
        .and("contain.text", "Please enter a valid email address.");
    });
  });
});
