export class PIMPage {

    constructor(page) {
        this.page = page;

        // Navigation
       // this.pimMenu = page.getByRole('link', { name: 'PIM' }); moved to DashboardPage.js
        this.addButton = page.getByRole('button', { name: 'Add' });

        // Employee Form
        this.firstNameInput = page.locator('input[name="firstName"]');
        this.middleNameInput = page.locator('input[name="middleName"]');
        this.lastNameInput = page.locator('input[name="lastName"]');
        this.saveButton = page.getByRole('button', { name: 'Save' });

        //Employee search
       //this.employeeNameSearchInput = page.getByPlaceholder('Type for hints...'); - changed to getByRole('textbox', { name: 'Type for hints...' }).first() for better accessibility
        this.employeeNameSearchInput = page.getByRole('textbox', { name: 'Type for hints...' }).first();
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.resetButton = page.getByRole('button',{name: "Reset"});

    }
    
    //Moved to DashboardPage.js
    // async openPIM() {
    //     await this.pimMenu.click();
    // }

    async clickAddButton() {
        await this.addButton.click();
    }

    async enterFirstName(firstName) {
        await this.firstNameInput.fill(firstName);
    }
    async enterMiddleName(middleName) {
        await this.middleNameInput.fill(middleName);
    }
    async enterLastName(lastName) {
        await this.lastNameInput.fill(lastName);
    }

    async clickSave() {
        await this.saveButton.click();
    }

    async addEmployee(firstName, middleName, lastName) {
    await this.enterFirstName(firstName);
    await this.enterMiddleName(middleName);
    await this.enterLastName(lastName);
    await this.clickSave();
    }

    async enterEmployeeName(employeeName) {
        await this.employeeNameSearchInput.fill(employeeName);
    }

    async clickSearchButton(){
        await this.searchButton.click();
    }

    async clickResetButton(){
        await this.resetButton.click();
    }

    async searchEmployee(employeeName){
        await this.enterEmployeeName(employeeName);
        await this.clickSearchButton();
    }
}