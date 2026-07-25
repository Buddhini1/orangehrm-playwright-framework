import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

const loginData = require('../test-data/loginData.json');

let loginPage;

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
});

test('Login - Verify user can login with valid credentials', async ({ page }) => {

    //const loginPage = new LoginPage(page);
    //await loginPage.navigate();
    // use let loginPage instead commented section here.(befoereach hook)
    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    await expect(page).toHaveURL(/dashboard/);

});

test('Login - Verify error message is displayed for invalid credentials', async ({ page }) => {

    await loginPage.login(
        loginData.invalidUser.username,
        loginData.invalidUser.password
    );

    await expect(
        page.locator('.oxd-alert-content-text')
    ).toContainText('Invalid credentials');

});

test('Login - Verify validation message for empty username', async ({ page }) => {

    await loginPage.login(
        loginData.emptyUsername.username,
        loginData.emptyUsername.password
    );

    await expect(
        page.locator('.oxd-input-field-error-message')
    ).toContainText('Required');

});

test('Login - Verify user can logout successfully', async ({ page }) => {

    const dashboardPage = new DashboardPage(page);

    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    await dashboardPage.logout();

    await expect(
        page.locator('input[name="username"]')
    ).toBeVisible();

});

// test('PIM - Verify user can open PIM module', async ({ page }) => {

//     const pimPage = new PIMPage(page);

//     await loginPage.login(
//         loginData.validUser.username,
//         loginData.validUser.password
//     );

//     await pimPage.openPIM();
//     await expect(page).toHaveURL(/pim/);

// }); need to add pimpage import