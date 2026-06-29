import { Page } from '@playwright/test';
import CommonUtils from '../../utils/CommonUtils';
import TestBase from '../../utils/TestBase';
import LoginPage from '../../pages/LoginPage';
import DisclosurePage from '../../pages/DisclosurePage';

export class StepBase {
    public page: Page;
    public commonUtils: CommonUtils;
    public testBase: TestBase;
    public loginPage: LoginPage;
    public disclosurePage: DisclosurePage;

    constructor(page: Page) {
        this.page = page;
        this.commonUtils = new CommonUtils(page);
        this.testBase = new TestBase(page);
        this.loginPage = new LoginPage(page);
        this.disclosurePage = new DisclosurePage(page);
    }
}