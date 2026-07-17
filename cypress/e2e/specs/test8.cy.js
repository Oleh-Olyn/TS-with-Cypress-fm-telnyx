import mainPage from "../pages/mainPage";

describe("Checking footer links in Company section", () => {
  it("test8", () => {
    cy.visit("/");

    mainPage.element.companySectionTitle().should("be.visible");
    mainPage.element.ourNetworkLink().should("be.visible");
    mainPage.element.globalCoverageLink().should("be.visible");
    mainPage.element.releaseNotesLink().should("be.visible");
    mainPage.element.careersLink().should("be.visible");
    mainPage.element.voiceAILink().should("be.visible");
    mainPage.element.aiGlossaryLink().should("be.visible");
    mainPage.element.shopLink().should("be.visible");

    mainPage.clickOurNetwork();
    cy.url().should("include", "/our-network");

    mainPage.clickGlobalCoverage();
    cy.url().should("include", "/global-communications");

    mainPage.clickReleaseNotes();
    cy.url().should("include", "/release-notes");

    mainPage.clickCareers();
    cy.url().should("include", "/careers");

    mainPage.clickVoiceAI();
    cy.url().should("include", "/voice-ai");

    mainPage.clickAIGlossary();
    cy.url().should("include", "/learn-ai");

    mainPage.element
      .shopLink()
      .should("have.attr", "href", "https://shop.telnyx.com/");
  });
});
