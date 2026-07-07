import { Page, Locator } from '@playwright/test';
import BasePage from './BasePage';
import { env } from 'process';
require('dotenv').config();



class LoginPage extends BasePage {
  public readonly page: Page;
  private readonly DEFAULT_VIEWPORT = { width: 1500, height: 800 };

  // Reusable locators
  public readonly emailInput: Locator;
  public readonly submitButton: Locator;
  public readonly passwordInput: Locator;
  public readonly url: string | undefined;
  public readonly usernameToEnter: string | undefined;
  public readonly passwordToEnter: string | undefined;
  

  constructor(page: Page) {
    super(page);
    this.page = page;

    this.emailInput = this.page.locator('input[type="email"]');
    this.submitButton = this.page.locator('input[type="submit"]');
    this.passwordInput = this.page.locator('input[type="password"]');
  }


  async clickSignIn(): Promise<void> {
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }

  async fillTextboxByRole(name: string, value: string): Promise<void> {
    await this.page.getByRole('textbox', { name: name }).fill(value);
  }

  async clickButtonByRole(name: string): Promise<void> {
    await this.page.getByRole('button', { name: name }).click();
  }

  async login(testBase: any): Promise<void> {
    console.log('Filling credentials...');
    await this.navigateToUrl(process.env.BASE_URL_PORTAL || '');
    await this.page.setViewportSize(this.DEFAULT_VIEWPORT);
    
    // Wait for page to load properly
    await this.page.waitForLoadState('networkidle', { timeout: 60000 });
    await this.page.waitForTimeout(3000);
    
    // Wait for email field to be available
    await this.page.getByRole('textbox', { name: 'Email Address' }).waitFor({ state: 'visible', timeout: 60000 });

    await this.fillTextboxByRole('Email Address', process.env.PORTAL_USERNAME || '');
    await this.fillTextboxByRole('Password', process.env.PORTAL_PASSWORD || '');
    await this.clickButtonByRole('Sign in');
    
    // Wait for login to complete and page to redirect
    await this.page.waitForLoadState('networkidle', { timeout: 60000 });
    await this.page.waitForTimeout(5000);
    
    // Wait for the main application to be ready
    try {
      await this.page.getByRole('link', { name: 'Teams' }).waitFor({ state: 'visible', timeout: 60000 });
    } catch {
      // If Teams link not immediately visible, wait a bit more for the app to load
      await this.page.waitForTimeout(3000);
    }
  }

  async loginExistingURL(): Promise<void> {
    console.log('Filling credentials...');
    await this.fillTextboxByRole('Email Address', process.env.PORTAL_USERNAME || '');
    await this.fillTextboxByRole('Password', process.env.PORTAL_PASSWORD || '');
    await this.clickButtonByRole('Sign in');
  }

  async navigateToDynamicsCRM(): Promise<void> {
    console.log('Navigating to Dynamics CRM...');
    await this.navigateToUrl("http:test://localhost:3000");
    console.log('navigated');
    await this.page.setViewportSize(this.DEFAULT_VIEWPORT);
    await this.page.waitForLoadState('networkidle', { timeout: 60000 });
    await this.emailInput.fill("username" );
    await this.submitButton.click();
    await this.passwordInput.fill(process.env.CRM_PASSWORD !);
    await this.submitButton.click();
  }
}

export default LoginPage;