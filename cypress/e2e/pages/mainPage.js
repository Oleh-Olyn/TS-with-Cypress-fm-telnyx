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

    companySectionTitle: () => cy.contains("p", "Company"),
    ourNetworkLink: () => cy.contains("footer a", "Our Network"),
    globalCoverageLink: () => cy.contains("footer a", "Global Coverage"),
    releaseNotesLink: () => cy.contains("footer a", "Release Notes"),
    careersLink: () => cy.contains("footer a", "Careers"),
    voiceAILink: () => cy.contains("footer a", "Voice AI"),
    aiGlossaryLink: () => cy.contains("footer a", "AI Glossary"),
    shopLink: () => cy.contains("footer a", "Shop"),

    legalSectionTitle: () => cy.get("footer").contains("Legal"),
    dataPrivacyLink: () => cy.get("footer").contains("Data and Privacy"),
    reportAbuseLink: () => cy.get("footer").contains("Report Abuse"),
    privacyPolicyLink: () => cy.get("footer").contains("Privacy Policy"),
    cookiePolicyLink: () => cy.get("footer").contains("Cookie Policy"),
    lawEnforcementLink: () => cy.get("footer").contains("Law Enforcement"),
    acceptableUseLink: () => cy.get("footer").contains("Acceptable Use"),
    trustCenterLink: () => cy.get("footer").contains("Trust Center"),
    countryRequirementsLink: () =>
      cy.get("footer").contains("Country Specific Requirements"),
    websiteTermsLink: () =>
      cy.get("footer").contains("Website Terms and Conditions"),
    serviceTermsLink: () =>
      cy.get("footer").contains("Terms and Conditions of Service"),

    compareSectionTitle: () => cy.get("footer").contains("Compare"),
    elevenLabsLink: () => cy.get("footer").contains("ElevenLabs"),
    vapiLink: () => cy.get("footer").contains("Vapi"),
    basetenLink: () => cy.get("footer").contains("Baseten"),
    togetherAiLink: () => cy.get("footer").contains("Together.ai"),
    twilioLink: () => cy.get("footer").contains("Twilio"),
    bandwidthLink: () => cy.get("footer").contains("Bandwidth"),
    vonageLink: () => cy.get("footer").contains("Vonage"),
    amazonConnectLink: () => cy.get("footer").contains("Amazon Connect"),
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

  clickFooterLink(link) {
    link().scrollIntoView({ block: "center" }).should("be.visible");

    link().click({ force: true });
  }

  clickOurNetwork() {
    this.clickFooterLink(this.element.ourNetworkLink);
  }

  clickGlobalCoverage() {
    this.clickFooterLink(this.element.globalCoverageLink);
  }

  clickReleaseNotes() {
    this.clickFooterLink(this.element.releaseNotesLink);
  }

  clickCareers() {
    this.clickFooterLink(this.element.careersLink);
  }

  clickVoiceAI() {
    this.clickFooterLink(this.element.voiceAILink);
  }

  clickAIGlossary() {
    this.clickFooterLink(this.element.aiGlossaryLink);
  }

  clickShopDataPrivacyLink() {
    this.clickFooterLink(this.element.dataPrivacyLink);
  }

  clickReportAbuseLink() {
    this.clickFooterLink(this.element.reportAbuseLink);
  }

  clickPrivacyPolicyLink() {
    this.clickFooterLink(this.element.privacyPolicyLink);
  }

  clickCookiePolicyLink() {
    this.clickFooterLink(this.element.cookiePolicyLink);
  }

  clickLawEnforcementLink() {
    this.clickFooterLink(this.element.lawEnforcementLink);
  }

  clickAcceptableUseLink() {
    this.clickFooterLink(this.element.acceptableUseLink);
  }

  clickCountryRequirementsLink() {
    this.clickFooterLink(this.element.countryRequirementsLink);
  }

  clickWebsiteTermsLink() {
    this.clickFooterLink(this.element.websiteTermsLink);
  }

  clickServiceTermsLink() {
    this.clickFooterLink(this.element.serviceTermsLink);
  }

  clickElevenLabs() {
    this.clickFooterLink(this.element.elevenLabsLink);
  }

  clickVapi() {
    this.clickFooterLink(this.element.vapiLink);
  }

  clickBaseten() {
    this.clickFooterLink(this.element.basetenLink);
  }

  clickTogetherAi() {
    this.clickFooterLink(this.element.togetherAiLink);
  }

  clickTwilio() {
    this.clickFooterLink(this.element.twilioLink);
  }

  clickBandwidth() {
    this.clickFooterLink(this.element.bandwidthLink);
  }

  clickVonage() {
    this.clickFooterLink(this.element.vonageLink);
  }

  clickAmazonConnect() {
    this.clickFooterLink(this.element.amazonConnectLink);
  }
}

export default new MainPage();
