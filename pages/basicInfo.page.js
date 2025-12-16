// pages/basicinfo.page.js
export class BasicInfoPage {
    constructor(page) {
        this.page = page;
        this.howReportedDropdown = page.locator('select[name="FNOLWizard-FullWizardStepSet-FNOLWizard_BasicInfoScreen-PanelRow-BasicInfoDetailViewPanelDV-HowReported"]');
        this.reportedByNameDropdown = page.locator('select[name="FNOLWizard-FullWizardStepSet-FNOLWizard_BasicInfoScreen-PanelRow-BasicInfoDetailViewPanelDV-ReportedBy_Name"]');
        this.relationToInsuredDropdown = page.getByLabel('Relation to Insured');
        this.dateInput = page.getByRole('textbox', { name: 'date input' });
        this.workPhoneInput = page.getByRole('textbox', { name: 'Work Phone' });
        this.regionText = page.getByText('Current Region: United States');
        this.mobileInput = page.getByRole('textbox', { name: 'Mobile' });
        this.primaryPhoneDropdown = page.getByLabel('Primary Phone');
        this.emailInput = page.getByRole('textbox', { name: 'Email' });
        this.nextButton = page.getByRole('button', { name: 'Next' });
    }

    // Individual field methods for granular test steps
    async selectHowReported(howReported) {
        if (howReported) {
            await this.howReportedDropdown.selectOption(howReported);
        }
    }

    async fillReportedByName(reportedByName) {
        if (reportedByName) {
            await this.reportedByNameDropdown.selectOption({ label: reportedByName });
        }
    }

    async selectRelationToInsured(relationToInsured) {
        await this.relationToInsuredDropdown.selectOption(relationToInsured);
    }

    async fillDate(date) {
        await this.dateInput.click();
        await this.dateInput.fill(date);
    }

    async fillWorkPhone(workPhone) {
        await this.workPhoneInput.click();
        await this.workPhoneInput.fill(workPhone);
    }

    async fillMobile(mobile) {
        await this.regionText.click();
        await this.mobileInput.click();
        await this.mobileInput.fill(mobile);
    }

    async fillPrimaryPhone(primaryPhone) {
        await this.regionText.click();
        await this.primaryPhoneDropdown.selectOption(primaryPhone);
    }

    async fillEmail(email) {
        await this.emailInput.click();
        await this.emailInput.fill(email);
    }
}