import { Locator, Page } from "@playwright/test";
import { faker } from "@faker-js/faker/locale/en";

export class LoanPage {
    readonly URL = 'https://loan-app.tallinn-learning.ee/small-loan';
    readonly page: Page;
    readonly amountInput: Locator;
    readonly amountSlider: Locator;
    readonly periodInput: Locator;
    readonly periodSlider: Locator;
    readonly applyButton: Locator;
    readonly errorMessage: Locator;
    readonly imageButton1: Locator;
    readonly imageButton2: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginContinueButton: Locator;
    readonly finalName: Locator;
    readonly finalLanguage: Locator;
    readonly finalContinueButton: Locator;
    readonly finalSuccessButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.amountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.amountSlider = page.getByTestId('id-small-loan-calculator-field-amount-slider');
        this.periodInput = page.getByTestId('ib-small-loan-calculator-field-period');
        this.periodSlider = page.getByTestId('ib-small-loan-calculator-field-period-slider');
        this.applyButton = page.getByTestId('id-small-loan-calculator-field-apply');
        this.errorMessage = page.getByTestId('id-small-loan-calculator-field-error');
        this.imageButton1 = page.getByTestId('id-image-element-button-image-1');
        this.imageButton2 = page.getByTestId('id-image-element-button-image-2');
        this.usernameInput = page.getByTestId('login-popup-username-input');
        this.passwordInput = page.getByTestId('login-popup-password-input');
        this.loginContinueButton = page.getByTestId('login-popup-continue-button');
        this.finalName = page.getByTestId('final-page-full-name');
        this.finalLanguage = page.getByTestId('final-page-communication-language');
        this.finalContinueButton = page.getByTestId('final-page-continue-button');
        this.finalSuccessButton = page.getByTestId('final-page-success-ok-button');
    }

    async open() {
        await this.page.goto(this.URL);
    }

    async scrollToImage1() {
        await this.imageButton1.scrollIntoViewIfNeeded();
        await this.imageButton1.click();
    }

    async scrollToImage2() {
        await this.imageButton2.scrollIntoViewIfNeeded();
        await this.imageButton2.click();
    }

    async startApplication() {
        await this.applyButton.click();
    }

    async login(username: string = faker.internet.email(), password: string = faker.internet.password()) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginContinueButton.click();
    }

    async completeFinalStep() {
        await this.finalContinueButton.click();
        await this.finalSuccessButton.click();
    }

    async fillAmount(value: string) {
        await this.amountInput.fill(value);
    }
}
