import mainPage from "../pages/mainPage";

describe("Checking social media icons", () => {
  it("test3", () => {
    cy.visit("/");

    mainPage.element.linkedinIcon().should("be.visible");
    mainPage.element.twitterIcon().should("be.visible");
    mainPage.element.facebookIcon().should("be.visible");

    mainPage.element
      .linkedinIcon()
      .should("have.attr", "href", "https://www.linkedin.com/company/telnyx");
    mainPage.element
      .twitterIcon()
      .should("have.attr", "href", "https://x.com/telnyx");
    mainPage.element
      .facebookIcon()
      .should("have.attr", "href", "https://www.facebook.com/Telnyx/");
  });
});
