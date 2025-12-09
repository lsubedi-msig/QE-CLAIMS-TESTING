

class LoginPage {

  constructor(page) {
    this.page = page;
    
    this.usernameInput = page.locator("[name*='username']");
    this.passwordInput = page.locator("[name*='password']");
    this.loginButton = page.locator("div[role='button'][class*='gw-action']");
    this.errorMessage = page.locator('.gw-VerbatimWidget--inner');
    this.homePageHeading = page.locator("[role='heading']");
  }

 
  async navigate(url) {
    await this.page.goto(url);
  }


  async fillUsername(username) {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  
  async clickLogin() {
    await this.loginButton.click();
  }


  async login(url,username, password) {
    await this.navigate(url);
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  
  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isLoginSuccessful() {
    return await this.homePageHeading.isVisible();
  }
}

module.exports = LoginPage;
