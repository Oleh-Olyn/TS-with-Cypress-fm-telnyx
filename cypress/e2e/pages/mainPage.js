class MainPage {
  element = {
    signUpBtn: () => cy.get('header a[href="/sign-up"]'),
    linkedinIcon: () => cy.get('a[href*="linkedin.com/company/telnyx"]'),
    twitterIcon: () => cy.get('a[href*="https://x.com/telnyx"]'),
    facebookIcon: () => cy.get('a[href*="https://www.facebook.com/Telnyx/"]'),
    chatGPTIcon: () => cy.get('a[href*="chat.openai.com"]'),
    claudeIcon: () => cy.get('a[href*="claude.ai"]'),
    perplexityIcon: () => cy.get('a[href*="perplexity.ai"]'),
    geminiIcon: () => cy.get('a[href*="google.com/search"]'),
    grokIcon: () => cy.get('a[href*="x.com/i/grok"]'),
    productsLink: () => cy.get("#radix-_R_12qbivb_"),
    solutionsLink: () => cy.get("#radix-_R_14qbivb_"),
    pricingLink: () => cy.get("#radix-_R_16qbivb_"),
    whyTelnexLink: () => cy.get("#radix-_R_18qbivb_"),
    resourcesLink: () => cy.get("#radix-_R_1aqbivb_"),
    developersLink: () => cy.get("#radix-_R_1cqbivb_"),
    contactUsBtn: () =>
      cy.get('a[href="https://telnyx.com/contact-us"]:visible'),
    logInBtn: () => cy.get('a[href="https://portal.telnyx.com"]:visible'),
  };

  clickProductsLink() {
    this.element.productsLink().click();
  }

  clickSolutionsLink() {
    this.element.solutionsLink().click();
  }

  clickPricingLink() {
    this.element.pricingLink().click();
  }

  clickWhyTelnexLink() {
    this.element.whyTelnexLink().click();
  }

  clickResourcesLink() {
    this.element.resourcesLink().click();
  }

  clickDevelopersLink() {
    this.element.developersLink().click();
  }

  clickContactUsBtn() {
    this.element.contactUsBtn().click();
  }

  clickSignUp() {
    this.element.signUpBtn().click();
  }
}

export default new MainPage();
