class SearchCreatePolicyPage {

    constructor(page) {
        this.page = page;
        this.findPolicy = page.getByRole('link', { name: 'Find Policy' });
        this.createUnverifiedPolicy = page.getByRole('link', { name: 'Create Unverified Policy' });
        this.createSelfInsured = page.getByRole('link', { name: 'Create Self-Insured' });
        this.policyNumber = page.getByRole('textbox', { name: 'Policy #' });
        this.policyType = page.getByRole('combobox', { name: 'Policy Type' });
        this.insuredName = page.getByRole('textbox', { name: 'Insured Name' });
        this.lossDate = page.getByRole('textbox', { name: 'date input' });
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
        this.resetButton = page.getByRole('button', { name: 'Reset' });
        
    }

    async clickFindPolicy(){
        await this.findPolicy.click();
        await this.page.waitForTimeout(1000);
    }

    async clickCreateUnverifiedPolicy(){
        await this.createUnverifiedPolicy.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickCreateSelfInsured(){
        await this.createSelfInsured.click();
        await this.page.waitForTimeout(1000);  
    }

    async enterPolicyNumber(policyNumber){
        await this.policyNumber.fill(policyNumber);
    }

    async selectPolicyType(policyType){
        await this.policyType.selectOption(policyType);
    }

    async enterInsuredName(name){
        await this.insuredName.fill(name);
    }

    async enterLossDate(lossDate){
        await this.lossDate.click();
        await this.lossDate.fill(lossDate);
    }

    async clickSearch(){
        await this.searchButton.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickCancel(){
        await this.cancelButton.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickNext(){
        await this.nextButton.click();
        await this.page.waitForTimeout(1000);  
    }

    async clickReset(){
        await this.resetButton.click();
        await this.page.waitForTimeout(1000);  
    }
}

module.exports = SearchCreatePolicyPage;