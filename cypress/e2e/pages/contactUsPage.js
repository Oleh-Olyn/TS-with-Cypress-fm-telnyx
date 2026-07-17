class ContactUsPage {
  element = {
    telnyxIcon: () =>
      cy.get('img[alt="Telnyx - Global Communications Platform Provider"]'),
  };

  clickTextlnuIcon() {
    this.element.telnyxIcon().click();
  }
}

export default new ContactUsPage();
