class HomePage {
    constructor(page) {
        this.page = page;
        this.userMenu = page.locator('#userMenu');
        this.homePageHeading = page.locator("[role='heading']");
        this.newClaimButton = page.locator('#TabBar-ClaimTab > .gw-action--expand-button > .gw-icon');
        this.newClaimOption = page.getByLabel('New Claim');
        this.searchClaimInput = page.getByRole('textbox', { name: '############' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
    }

    async clickNewClaim() {
        await this.newClaimButton.click();
        await this.page.waitForTimeout(1000);
    }
    async selectNewClaimOption() {
        await this.newClaimOption.click();
        await this.page.waitForTimeout(1000);
    }
    async searchClaim(claimNumber) {
        await this.searchClaimInput.click();
        await this.searchClaimInput.fill(claimNumber);
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);
    }

    async selectExistingClaim(claimNumberList) {
        // Click on menuitem that starts with this claim number
        await this.page.getByRole('menuitem').filter({ 
            hasText: new RegExp(`^${claimNumberList}`) 
        }).click();
    }

    async selectClaimMenuItem(claimNumberList) {
        // Ensure we only use first 8 characters
        const claimPrefix = claimNumberList.substring(0, 8);
        
        // Click on menuitem that starts with this policy number
        await this.page.getByRole('menuitem', { 
            name: new RegExp(`^${claimPrefix}`) 
        }).click();
    }


}

module.exports = HomePage;