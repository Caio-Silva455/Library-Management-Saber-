const { defineConfig } = require("cypress");

module.exports = defineConfig({
  screenshotOnRunFailure: false,
  e2e: {
    specPattern: "src/cypress/e2e/**/*.cy.js",
    supportFile: false,
  },
});
