class HomePage {
    constructor(page) {
        this.page = page;
        this.userMenu = page.locator('#userMenu');
        this.homePageHeading = page.locator("[role='heading']");
    }
}

module.exports = HomePage;