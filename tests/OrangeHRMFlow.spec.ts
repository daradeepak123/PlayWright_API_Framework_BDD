import { expect, test } from '@playwright/test';
import { UIHelper } from '../src/utils/uiHelpers';


test('functional flow', async ({ page }) => {


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForLoadState()
    const unameTB = page.locator("//input[@name='username']")
    const passwordTB = page.locator("//input[@name='password']")
    const loginBTN = page.locator("//button[@type='submit']")
    await page.waitForTimeout(3000)
    await UIHelper.fillTextBox(unameTB, 'Admin')
    await UIHelper.fillTextBox(passwordTB, 'admin123')
    await UIHelper.clickElement(loginBTN)


    const dashboardH6 = page.locator("//h6[text()='Dashboard']")
    await page.waitForLoadState()
    await page.waitForTimeout(3000)
    await expect(dashboardH6).toBeVisible()

    for (const widget of [
        'Time at Work',
        'My Actions',
        'Quick Launch',
        'Buzz Latest Posts',
        'Employees on Leave Today',
        'Employee Distribution by Sub Unit',
        'Employee Distribution by Location',
    ]) {
        await expect(page.getByText(widget, { exact: true })).toBeVisible()
    }
})