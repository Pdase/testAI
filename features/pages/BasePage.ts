import { Page } from '@playwright/test';
import CommonUtils from '../utils/CommonUtils';

class BasePage extends CommonUtils {
  public page: Page;

  constructor(page: Page) {
    super(page);
    this.page = page;
  }

  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async takeScreenshot(filename: string): Promise<void> {
    const fs = require('fs');
    const path = require('path');
    
    // Ensure the screenshots/failures directory exists
    const screenshotDir = path.dirname(filename);
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    
    await this.page.screenshot({ 
      path: filename,
      fullPage: true 
    });
  }

  async scrollToElement(selector: string): Promise<void> {
    await this.page.locator(selector).scrollIntoViewIfNeeded();
  }

  async isElementVisible(selector: string): Promise<boolean> {
    return await this.page.locator(selector).isVisible();
  }

  async getElementText(selector: string): Promise<string | null> {
    return await this.page.locator(selector).textContent();
  }
}

export default BasePage;