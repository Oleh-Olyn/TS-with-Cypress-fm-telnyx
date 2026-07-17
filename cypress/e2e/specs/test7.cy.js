import mainPage from "../pages/mainPage";
import contactUsPage from "../pages/contactUsPage";

describe("Checking functionality icon logo", () => {
  it("test7", () => {
    cy.viewport(1920, 1080);
    cy.visit("/");

    mainPage.clickContactUsBtn();
    cy.url().should("eq", "https://telnyx.com/contact-us");

    contactUsPage.clickTextlnuIcon();
    cy.url().should("eq", "https://telnyx.com/");
  });
});
