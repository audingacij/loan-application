import { test, expect } from '@playwright/test';
import { LoanPage } from '../pages/loan-page';

let loan: LoanPage;

test.beforeEach(async ({ page }) => {
    loan = new LoanPage(page);
    await loan.open();
});

test('verify application fields are in place', async () => {
    await expect(loan.amountInput).toBeVisible();
    await expect(loan.amountSlider).toBeVisible();
    await expect(loan.periodInput).toBeVisible();
    await expect(loan.periodSlider).toBeVisible();
    await expect(loan.applyButton).toBeVisible();
});

test('verify apply for loan button scrolls back to top', async () => {
    await loan.scrollToImage1();
    await expect(loan.amountInput).toBeInViewport();
    await loan.scrollToImage2();
    await expect(loan.amountInput).toBeInViewport();
});

test('verify loan application e2e', async () => {
    await loan.startApplication();
    await expect(loan.loginContinueButton).toBeDisabled();
    await loan.login();
    await expect(loan.finalName).toBeVisible();
    await expect(loan.finalLanguage).toBeVisible();
    await loan.completeFinalStep();
    await expect(loan.amountInput).toBeInViewport();
});

test('verify validation error for the amount field', async () => {
    await loan.fillAmount('0');
    await expect(loan.errorMessage).toBeVisible();
    await loan.fillAmount('500');
    await expect(loan.errorMessage).toBeHidden();
});
