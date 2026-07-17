import mainPage from "../pages/mainPage";

describe("Checking footer links in Compare section", () => {
  it("test10", () => {
    cy.visit("/");

    mainPage.element.compareSectionTitle().should("be.visible");
    mainPage.element.elevenLabsLink().should("be.visible");
    mainPage.element.vapiLink().should("be.visible");
    mainPage.element.basetenLink().should("be.visible");
    mainPage.element.togetherAiLink().should("be.visible");
    mainPage.element.twilioLink().should("be.visible");
    mainPage.element.bandwidthLink().should("be.visible");
    mainPage.element.vonageLink().should("be.visible");
    mainPage.element.amazonConnectLink().should("be.visible");

    mainPage.clickElevenLabs();
    cy.url().should("include", "/the-best-elevenlabs-alternative");

    mainPage.clickVapi();
    cy.url().should("include", "/the-best-vapi-alternative");

    mainPage.clickBaseten();
    cy.url().should("include", "/the-best-baseten-alternative");

    mainPage.clickTogetherAi();
    cy.url().should("include", "/the-best-together-alternative");

    mainPage.clickTwilio();
    cy.url().should("include", "/switch");

    mainPage.clickBandwidth();
    cy.url().should("include", "/the-better-bandwidth-alternative");

    mainPage.clickVonage();
    cy.url().should("include", "/the-better-vonage-voice-api-alternative");

    mainPage.clickAmazonConnect();
    cy.url().should(
      "include",
      "/amazon-connect-alternative-why-telnyx-is-a-smarter-choice",
    );
  });
});
