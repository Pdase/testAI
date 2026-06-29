import { expect, Page, Locator } from '@playwright/test';

class CommonUtils {
  public page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToUrl(url: string, timeout: number = 30000): Promise<void> {
    console.log(`Navigating to ${url}...`);
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: timeout
    });
  }

  async waitForPageLoad(timeout: number = 30000): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: timeout });
  }

  async fillText(selector: string, text: string): Promise<void> {
    await this.page.locator(selector).fill(text);
  }

  async clickElement(selector: string): Promise<void> {
    await this.page.locator(selector).click();
  }

  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    await this.page.waitForSelector(selector, { timeout: timeout });
  }

  getElementByRole(role: string, name: string): Locator {
    return this.page.getByRole(role as any, { name: name }).first();
  }

  getButtonByName(name: string): Locator {
    return this.page.getByRole('button', { name: name }).first();
  }

  getTextboxByName(name: string): Locator {
    return this.page.getByRole('textbox', { name: name }).first();
  }
}

export default CommonUtils;