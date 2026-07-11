const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://telnyx.com/",
    specPattern: "cypress/e2e/specs/**/*.cy.js",
  },

  viewportWidth: 1920,
  viewportHeight: 1080,
  video: false,
});
