import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';

const loginData = require('../test-data/loginData.json');
const searchemployee = require('../test-data/searchemployee.json');

test('PIM - Verify a user can search an employee using name', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PIMPage(page);

    //Login
    await loginPage.navigate();
    await loginPage.login(loginData.validUser.username, loginData.validUser.password);

    //Nav to PIM Page
    await dashboardPage.openPIM();

    // search function
   await pimPage.searchEmployee(searchemployee.SearchInput.employeeName);
   await expect(
    page.locator('.oxd-table-body')
  ).toContainText(searchemployee.SearchInput.employeeName);
});