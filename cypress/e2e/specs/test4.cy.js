import mainPage from "../pages/mainPage";

describe("Checking AI chat bots icons", () => {
  it("test4", () => {
    cy.visit("/");

    mainPage.element.chatGPTIcon().should("be.visible");
    mainPage.element.claudeIcon().should("be.visible");
    mainPage.element.perplexityIcon().should("be.visible");
    mainPage.element.geminiIcon().should("be.visible");
    mainPage.element.grokIcon().should("be.visible");

    mainPage.element
      .chatGPTIcon()
      .should(
        "have.attr",
        "href",
        "https://chat.openai.com/?q=What makes Telnyx's global network different, breakdown call quality for normal phone calls and voice AI calls.",
      );
    mainPage.element
      .claudeIcon()
      .should(
        "have.attr",
        "href",
        "https://claude.ai/new?q=What makes Telnyx's global network different, breakdown call quality for normal phone calls and voice AI calls.",
      );
    mainPage.element
      .perplexityIcon()
      .should(
        "have.attr",
        "href",
        "https://www.perplexity.ai/search?q=What makes Telnyx's global network different, breakdown call quality for normal phone calls and voice AI calls.",
      );
    mainPage.element
      .geminiIcon()
      .should(
        "have.attr",
        "href",
        "https://www.google.com/search?udm=50&aep=11&q=What makes Telnyx's global network different, breakdown call quality for normal phone calls and voice AI calls.",
      );
    mainPage.element
      .grokIcon()
      .should(
        "have.attr",
        "href",
        "https://x.com/i/grok?text=What makes Telnyx's global network different, breakdown call quality for normal phone calls and voice AI calls.",
      );
  });
});
