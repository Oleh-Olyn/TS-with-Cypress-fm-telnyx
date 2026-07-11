import mainPage from "../pages/mainPage";

describe("Checking header links and buttons", () => {
  it("test5", () => {
    cy.viewport(1920, 1080);
    cy.visit("/");

    mainPage.element.productsLink().should("be.visible");
    mainPage.element.solutionsLink().should("be.visible");
    mainPage.element.pricingLink().should("be.visible");
    mainPage.element.whyTelnexLink().should("be.visible");
    mainPage.element.resourcesLink().should("be.visible");
    mainPage.element.developersLink().should("be.visible");
    mainPage.element.contactUsBtn().should("be.visible");
    mainPage.element.logInBtn().should("be.visible");
    mainPage.element.signUpBtn().should("be.visible");

    mainPage.clickProductsLink();
    mainPage.element
      .productsLink()
      .should("have.attr", "aria-expanded", "true");
    mainPage.clickSolutionsLink();
    mainPage.element
      .solutionsLink()
      .should("have.attr", "aria-expanded", "true");
    mainPage.clickPricingLink();
    mainPage.element.pricingLink().should("have.attr", "aria-expanded", "true");
    mainPage.clickWhyTelnexLink();
    mainPage.element
      .whyTelnexLink()
      .should("have.attr", "aria-expanded", "true");
    mainPage.clickResourcesLink();
    mainPage.element
      .resourcesLink()
      .should("have.attr", "aria-expanded", "true");
    mainPage.clickDevelopersLink();
    mainPage.element
      .developersLink()
      .should("have.attr", "aria-expanded", "true");

    mainPage.element
      .logInBtn()
      .should("have.attr", "href")
      .and("include", "portal.telnyx.com");
    mainPage.clickContactUsBtn();
    cy.url().should("eq", "https://telnyx.com/contact-us");
    mainPage.clickSignUp();
    cy.url().should("eq", "https://telnyx.com/sign-up");
  });
});
