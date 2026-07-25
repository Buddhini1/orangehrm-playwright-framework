import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPage';

const loginData = require('../test-data/loginData.json');
const employeeData = require('../test-data/employeeData.json');

import { generateEmployeeName } from '../utils/randomData';

test('PIM - Verify HR user can add a new employee', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PIMPage(page);

    // Login
    await loginPage.navigate();

    await loginPage.login(
        loginData.validUser.username,
        loginData.validUser.password
    );

    // Navigate to PIM
    await dashboardPage.openPIM();  // Not use await pimPage.openPIM(); because openPIM() method is moved to DashboardPage.js

    // Click Add
    await pimPage.clickAddButton();

    // Generate unique first name
    const firstName = generateEmployeeName(
        employeeData.employee.firstName
    );

    // Add Employee
    await pimPage.addEmployee(
        firstName,
        employeeData.employee.middleName,
        employeeData.employee.lastName
    );

});