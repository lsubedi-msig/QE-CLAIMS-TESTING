class PolicyVehiclePage {
    constructor(page) {
        this.page = page;
        this.involvedPolicyVehicleHeading = page.getByRole('heading', { name: 'Select Involved Policy Vehicle' });
        this.policyVehicleTable = page.locator('#InvolvedPolicyVehicleSearchResults-PolicyVehicleSearchResultsLV');
        this.policyVehicleRows = this.policyVehicleTable.locator('tbody tr');
        this.sortByAscendingButton = page.getByRole('button', { name: 'Vehicle', exact: true });
        this.selectVehicle = page.getByRole('row', { name: 'Selected California 001 005' }).getByLabel('SelectedSelected');
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.backButton = page.getByRole('button', { name: 'Back' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        
    }

    async involvedPolicyVehicleHeadingVisible() {
        await this.involvedPolicyVehicleHeading.waitFor({ state: 'visible' });
    }

    async clickSortByAscendingButton() {
        await this.sortByAscendingButton.click();
        await this.page.waitForTimeout(1000);
    }

    async selectVehicleCheckbox() {
        await this.selectVehicle.click();
        await this.page.waitForTimeout(1000);
    }

    async clickNext() {
        await this.nextButton.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickBack() {
        await this.backButton.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickCancel() {
        await this.cancelButton.click();
        await this.page.waitForTimeout(1000);  
    }
}

module.exports = PolicyVehiclePage;