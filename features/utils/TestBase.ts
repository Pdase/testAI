import { Page } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import CommonUtils from './CommonUtils';
import * as testData from '../data/testData.json';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();


interface TestDataType {
  PostalCode: string;
  DateOfBirth: string;
  CountryOfResidence: string;
  CountryOfMemberEngland: string;
  Address1: string;
  Telephone: string;
  userContactDetails: {
    address: string;
    telephone: string;
    postcode: string;
  };
}

class TestBase {
  public page: Page;
  public commonUtils: CommonUtils;
  public loginPage: LoginPage;
  public testData: TestDataType;
  public config: { defaultPassword: string };

  constructor(page: Page) {
    if (!page) {
      throw new Error('Page object is required but was not provided to TestBase constructor');
    }
    this.page = page;
    
    this.commonUtils = new CommonUtils(page);
    this.loginPage = new LoginPage(page);
    this.testData = (testData as any).testData;
    
    // Initialize config with default password
    this.config = {
      defaultPassword: 'Default@123' // Default password for new user registration
    };
  }

  async navigateToUrl(url: string, timeout: number = 30000): Promise<void> {
    return await this.commonUtils.navigateToUrl(url, timeout);
  }

  async waitForPageLoad(timeout: number = 30000): Promise<void> {
    return await this.commonUtils.waitForPageLoad(timeout);
  }

  async verifyPageTitle(expectedTitle: string): Promise<void> {
    return await this.commonUtils.verifyPageTitle(expectedTitle);
  }

  async takeScreenshot(filename: string): Promise<void> {
    await this.page.screenshot({ path: filename });
  }

  async performLogin(): Promise<void> {
    return await this.loginPage.login(this);
  }

  getPage(pageName: string): LoginPage | CommonUtils {
    const pages: Record<string, LoginPage | CommonUtils> = {
      'login': this.loginPage,
      'common': this.commonUtils
    };
    return pages[pageName.toLowerCase()];
  }

  async clickElement(selector: string): Promise<void> {
    return await this.commonUtils.clickElement(selector);
  }

  async fillText(selector: string, text: string): Promise<void> {
    return await this.commonUtils.fillText(selector, text);
  }

  async getElementByRole(role: string, name: string) {
    return this.commonUtils.getElementByRole(role, name);
  }

  async clickOnElementByRole(role: string, name: string): Promise<void> {
    const element = (await this.getElementByRole(role, name));
    await element.click();
  }

  async enterTextToElementByRole(name: string, textToEnter: string): Promise<void> {
    const element = await this.getElementByRole('textbox', name);
    await element.fill(textToEnter);
  }

  async enterTextToElementById(id: string, textToEnter: string): Promise<void> {
    await this.page.locator(`#${id}`).fill(textToEnter);
  }

  async enterTextToElementByPlaceholder(placeholder: string, textToEnter: string): Promise<void> {
    await this.page.getByPlaceholder(placeholder).fill(textToEnter);
  }

  async enterTextToComboBox(name: string, textToEnter: string): Promise<void> {
    const element = await this.getElementByRole('combobox', name);
    await element.fill(textToEnter);
  }

  generateRandomText(prefix: string = "RandomName"): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let randomLetters = '';
    for (let i = 0; i < 5; i++) {
      randomLetters += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    return `${prefix}${randomLetters}`;
  }

  generateRandomString(length: number = 10, includeNumbers: boolean = true): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const chars = includeNumbers ? letters + numbers : letters;
    
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  generateRandomEmail(domain: string = "yopmail.com"): string {
    const randomNumbers = Math.floor(10000 + Math.random() * 90000); // Generates 5-digit number
    return `test${randomNumbers}@${domain}`;
  }

  generateRandomPhone(): string {
    const areaCode = Math.floor(100 + Math.random() * 900);
    const firstPart = Math.floor(100 + Math.random() * 900);
    const secondPart = Math.floor(1000 + Math.random() * 9000);
    return `${areaCode}-${firstPart}-${secondPart}`;
  }

  getTimestamp(): string {
    return Date.now().toString();
  }

  generateUniqueText(baseName: string = "TestUser"): string {
    return `${baseName}_${this.getTimestamp()}`;
  }

  async waitForUrl(urlPattern: RegExp, timeout: number = 30000): Promise<void> {
    await this.page.waitForURL(urlPattern, { timeout });
  }
}

export default TestBase;