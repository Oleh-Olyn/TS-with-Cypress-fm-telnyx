import mainPage from "../pages/mainPage";

describe("Checking footer links in Legal section", () => {
  it("test9", () => {
    cy.visit("/");

    mainPage.element.legalSectionTitle().should("be.visible");
    mainPage.element.dataPrivacyLink().should("be.visible");
    mainPage.element.reportAbuseLink().should("be.visible");
    mainPage.element.privacyPolicyLink().should("be.visible");
    mainPage.element.cookiePolicyLink().should("be.visible");
    mainPage.element.lawEnforcementLink().should("be.visible");
    mainPage.element.acceptableUseLink().should("be.visible");
    mainPage.element.trustCenterLink().should("be.visible");
    mainPage.element.countryRequirementsLink().should("be.visible");
    mainPage.element.websiteTermsLink().should("be.visible");
    mainPage.element.serviceTermsLink().should("be.visible");

    mainPage.element.dataPrivacyLink().click();
    cy.url().should("include", "/data-privacy");

    mainPage.element.reportAbuseLink().click();
    cy.url().should("include", "/report-abuse");
    cy.go("back");

    mainPage.element.privacyPolicyLink().click();
    cy.url().should("include", "/privacy-policy");

    mainPage.element.cookiePolicyLink().click();
    cy.url().should("include", "/cookie-policy");

    mainPage.element.lawEnforcementLink().click();
    cy.url().should("include", "/law-enforcement");
    cy.go("back");

    mainPage.element.acceptableUseLink().click();
    cy.url().should("include", "/acceptable-use");

    mainPage.element
      .trustCenterLink()
      .should("have.attr", "href", "https://trust.telnyx.com");

    mainPage.element.countryRequirementsLink().click();
    cy.url().should("include", "/country-specific-requirements");

    mainPage.element.websiteTermsLink().click();
    cy.url().should("include", "/terms-and-conditions");

    mainPage.element.serviceTermsLink().click();
    cy.url().should("include", "/terms-and-conditions-of-service");
  });
});
