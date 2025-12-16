const { Reporter } = require('@playwright/test/reporter');

class EmojiTimingReporter {
  constructor() {
    this.suiteStartTimes = new Map();
    this.suiteDurations = new Map();
    this.suiteResults = new Map();
  }

  onBegin(config, suite) {
    this.globalStart = Date.now();
  }

  onSuiteBegin(suite) {
    if (suite.parent) {
      this.suiteStartTimes.set(suite.title, Date.now());
    }
  }

  onSuiteEnd(suite) {
    if (suite.parent) {
      const start = this.suiteStartTimes.get(suite.title);
      if (start) {
        const duration = Date.now() - start;
        this.suiteDurations.set(suite.title, duration);
      }
    }
  }

  onTestEnd(test, result) {
    const suiteTitle = test.parent.title;
    if (!this.suiteResults.has(suiteTitle)) {
      this.suiteResults.set(suiteTitle, []);
    }
    this.suiteResults.get(suiteTitle).push(result.status);
  }

  onEnd() {
    const fs = require('fs');
    const path = require('path');
    let summary = 'Test Suite Execution Summary:\n';
    for (const [suite, duration] of this.suiteDurations.entries()) {
      const results = this.suiteResults.get(suite) || [];
      const allPassed = results.length > 0 && results.every(r => r === 'passed');
      const emoji = allPassed ? '✅' : '❌';
      const seconds = (duration / 1000).toFixed(2);
      summary += `${emoji}  ${suite} - ${seconds}s\n`;
    }
    const outputDir = path.join(process.cwd(), 'reports');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.writeFileSync(path.join(outputDir, 'emoji-timing-summary.txt'), summary);
  }
}

module.exports = EmojiTimingReporter;
