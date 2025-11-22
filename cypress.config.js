const { defineConfig } = require("cypress");

module.exports = defineConfig({
  video: true,             // Video kaydı açık
  videoCompression: 15,    // Kaliteli sıkıştırma
  videosFolder: "cypress/videos",
  screenshotOnRunFailure: true,

  e2e: {
    setupNodeEvents(on, config) {
      // eventler buraya
    },
  },
});
