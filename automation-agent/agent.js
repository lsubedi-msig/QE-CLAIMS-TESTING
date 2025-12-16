
const { allure } = require('allure-playwright');

class CustomAgent {

  onBegin(config, suite) {
    console.log(`✅ Test run started with ${suite.allTests().length} tests`);
    console.log('🔹 Reminder: For maintainable tests, use modular Page Object Model (POM) classes with one method per field/action, step-by-step screenshots, and externalized test data in JSON files. Follow ES module syntax and established project style.');
  }

  async onTestEnd(test, result) {
    console.log(`📌 Test finished: ${test.title} | Status: ${result.status}`);

    if (result.status === 'failed') {
      console.log(`❗ Suggestion: Check locator stability, retry the test, and ensure your page objects and tests follow the modular, maintainable style (POM, granular methods, screenshots, externalized data).`);

      // Attach screenshot and video to Allure
      for (const attachment of result.attachments) {
        if (attachment.name === 'screenshot') {
          allure.attachment('Screenshot', attachment.path, 'image/png');
        }
        if (attachment.name === 'video') {
          allure.attachment('Video', attachment.path, 'video/webm');
        }
      }
    }
  }

  onEnd(result) {
    console.log(`✅ All tests completed. Status: ${result.status}`);
    console.log('Next steps: Review Allure report for screenshots and videos. For future tests, continue using modular POM classes, granular methods, and externalized test data for best maintainability.');
  }
}

module
