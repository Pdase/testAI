import { Page, Locator, expect } from '@playwright/test';
import BasePage from './BasePage';
import TestBase from '../utils/TestBase';
import test from 'node:test';

interface UserDetails {
    address: string;
    telephone: string;
    postcode: string;
    town: string;
    county: string;
    emergencyContactName: string;
    emergencyContactRelationship: string;
    emergencyContactPhone: string;
    nationality: string;
    ethnicity: string;
    religion: string;
    gender: string;
    legalSex: string;
    sexualOrientation: string;
}

class DisclosurePage extends BasePage {
    public page: Page;

    constructor(page: Page) {
        super(page);
        this.page = page;
    }

    readonly CONTACT_NUMBER_LABEL = "Contact number This is the landline or mobile phone number we'll use if we need to call you.";
    readonly PHYSICAL_MENTAL_HEALTH_LABEL = "Do you consider yourself to have a physical health, mental health, or neurodiverse condition?";
    private readonly ARIA_LABEL_LEGAL_SEX = 'In order for us to carry out a criminal record check as part of your membership, we are required to ask your legal sex. This information will only be used for criminal record check, and like the rest of the diversity questions will not be visible to other members. If you would like to talk to someone about this, please contact the Support Centre.';
    private readonly RELIGION_FIELD = 'Religion / belief';

    // Navigation and Links
    readonly TEAMS_LINK = 'Teams';
    readonly FORGOT_PASSWORD_LINK = 'Forgot Password';

    // Buttons
    readonly ADD_MEMBER_MENUITEM = 'Add member';
    readonly SEARCH_MEMBER_DETAILS_BUTTON = /Search.*member.*details/i;
    readonly ADD_MEMBER_RADIO = 'Add new member';
    readonly ADD_MEMBER_AND_ASSIGN_ROLE_BUTTON = 'Add member and assign role';
    readonly ASSIGN_ROLE_BUTTON = 'Assign role';
    readonly VERIFY_CODE_BUTTON = 'Verify code';
    readonly CONTINUE_BUTTON = 'Continue';
    readonly SEND_VERIFICATION_CODE_BUTTON = 'Send verification code';
    readonly SAVE_CHANGES_BUTTON = 'Save changes';
    readonly SEARCH_BUTTON_ALL_UNITS = 'SEARCH button for All units, It is use to search the units';

    // Form Fields
    readonly FIRST_NAME_FIELD = 'First name';
    readonly SURNAME_FIELD = 'Surname';
    readonly DATE_OF_BIRTH_FIELD = 'Date of birth Age should be more than 17 years and 6 months';
    readonly POST_CODE_FIELD = 'Post code';
    readonly EMAIL_FIELD = 'Email';
    readonly COUNTRY_OF_RESIDENCE_FIELD = 'Country of residence';
    readonly COUNTRY_FIELD = 'Country';
    readonly TEAM_COMBOBOX = 'Team';
    readonly ROLE_COMBOBOX = 'Role';
    readonly TOWN_FIELD = 'Town';
    readonly COUNTY_FIELD = 'County';
    readonly ADDRESS_LINE_1_FIELD = 'Address line 1';
    readonly TELEPHONE_NUMBER_FIELD = 'Telephone number';
    readonly POSTCODE_FIELD = 'Postcode';
    readonly NAME_FIELD = 'Name';
    readonly RELATIONSHIP_FIELD = 'Relationship';
    readonly MAIN_PHONE_NUMBER_FIELD = 'Main phone number Landline or mobile phone number';
    readonly NATIONALITY_FIELD = 'Nationality';
    readonly ETHNICITY_FIELD = 'Ethnicity';
    readonly RELIGION_BELIEF_FIELD = 'Religion / belief';
    readonly GENDER_FIELD = 'Gender';
    readonly SEXUAL_ORIENTATION_FIELD = 'Sexual orientation';

    // Team and Role Values
    readonly PROGRAMME_TEAM = 'Programme Team';
    readonly TEAM_MEMBER_ROLE = 'Team Member';
    // ==================== LOCATORS ====================
    readonly myUnitsLocator: Locator = this.page.locator("//span[text()='My units']");
    readonly viewAllUnits: Locator = this.page.getByRole('link', { name: 'View all units' });
    readonly selectButtonForOrganisation: Locator = this.page.locator("//div[text()= 'Organisation']/following::div/button[contains(@aria-label ,'Select')]");
    readonly clickSearchMemberDetails: Locator = this.page.getByRole('button', { name: /Search.*member.*details/i });
    readonly addNewMemberConsent: Locator = this.page.locator("//input[@name = 'add-member-checkbox']");
    readonly programmeTeam: Locator = this.page.locator("//span[text()='Programme Team']");
    readonly teamMember: Locator = this.page.locator("//span[text()='Team Member']");
    readonly emailVerificationCodeInput: Locator = this.page.locator('#emailVerificationCode');
    readonly verifyCodeButton: Locator = this.page.getByRole('button', { name: 'Verify code' });
    readonly continueButton: Locator = this.page.getByRole('button', { name: 'Continue' });
    readonly passwordInputs: Locator = this.page.locator('input[type="password"]');
    readonly submitButton: Locator = this.page.locator('button[type="submit"]:visible');

    // User details form locators
    readonly addressInput: Locator = this.page.getByRole('textbox', { name: /address.*line.*1/i });
    readonly telephoneInput: Locator = this.page.locator('input[type="tel"], input[name*="phone"], input[placeholder*="phone"], input[aria-label*="phone"]');
    readonly postcodeInput: Locator = this.page.getByRole('textbox', { name: /postcode|postal/i });
    readonly textInputsVisible: Locator = this.page.locator('input[type="text"]:visible');

    // Password form locators
    readonly newPasswordInput: Locator = this.page.locator('#newPassword');
    readonly reenterPasswordInput: Locator = this.page.locator('#reenterPassword');
    readonly continueButtonElement: Locator = this.page.getByRole('button', { name: this.CONTINUE_BUTTON });

    // CRM and membership locators
    readonly membershipNumberLocator: Locator = this.page.locator("//p[contains(@id,'value-string-Membership-number')]");
    readonly menuButton: Locator = this.page.locator("(//button[@aria-label = 'Menu'])[1]");
    readonly sortByAscMenuItem: Locator = this.page.getByRole('menuitem', { name: 'Sort by ASC' });
    readonly nextPageButton: Locator = this.page.getByRole('button', { name: 'Go to next page' });
    readonly atlanticCell: Locator = this.page.getByRole('cell', { name: 'Eng&Wales -Atlantic' });
    readonly allInOneLocator: Locator = this.page.locator("//p[text()='All in one']");
    readonly disclosureRequestedCell: Locator = this.page.getByRole('cell', { name: 'Disclosure Requested' });
    readonly crmSearchBox: Locator = this.page.getByRole('searchbox', { name: 'Ask about data in this table.' });
    readonly firstNameSpan: Locator = this.page.locator("//span[contains(text(),'FirstName')]");
    readonly teamMemberSpan: Locator = this.page.locator("//span[contains(text(),'Team Member')]");
    readonly roleStatusLocator: Locator = this.page.locator("//div[contains(@data-id,'role_status')]//div[@aria-label]");

    // ==================== METHODS ====================

    async logout(): Promise<void> {
        await this.page.getByTestId('my-profile-popover-popOver-btn').click();
        await this.page.getByTestId('sign-out').click();
    }

    async refreshPage(): Promise<void> {
        await this.page.reload({ waitUntil: 'networkidle' });
        await this.page.waitForTimeout(2000);
    }

    async createANewTeamMember(TeamName: string, Country: string, testBase: TestBase): Promise<{ email: string, fullName: string }> {
        // Navigate to Teams and start member addition
        await testBase.clickOnElementByRole('link', this.TEAMS_LINK);
        await this.myUnitsLocator.click();
        await this.selectButtonForOrganisation.click();
        await testBase.clickOnElementByRole('menuitem', this.ADD_MEMBER_MENUITEM);

        // Fill personal details using TestBase methods
        const firstName = testBase.generateRandomText('FirstName');
        await testBase.enterTextToElementByRole(this.FIRST_NAME_FIELD, firstName);
        const lastName = testBase.generateRandomText('SurName');
        await testBase.enterTextToElementByRole(this.SURNAME_FIELD, lastName);
        await testBase.enterTextToElementByRole(this.DATE_OF_BIRTH_FIELD, testBase.testData.DateOfBirth);
        await testBase.enterTextToElementByRole(this.POST_CODE_FIELD, testBase.testData.PostalCode);

        // Generate and store email
        const randomEmail = testBase.generateRandomEmail();
        const fullName = `${firstName} ${lastName}`;
        console.log('Generated Email:', randomEmail);
        console.log('Generated Full Name:', fullName);
        await testBase.enterTextToElementByRole(this.EMAIL_FIELD, randomEmail);

        // Search for member and add new
        await this.clickSearchButton();
        await testBase.clickOnElementByRole('radio', this.ADD_MEMBER_RADIO);
        await testBase.enterTextToComboBox(this.COUNTRY_OF_RESIDENCE_FIELD, testBase.testData.CountryOfResidence);
        await testBase.clickOnElementByRole('option', testBase.testData.CountryOfResidence);

        // Add consent and assign role
        await this.addNewMemberConsent.check();
        await testBase.clickOnElementByRole('button', this.ADD_MEMBER_AND_ASSIGN_ROLE_BUTTON);
        await this.page.waitForTimeout(5000);

        // Set member country (using Country parameter)
        await this.selectDropdownOption(this.COUNTRY_FIELD, Country);

        // Team selection (using TeamName parameter)
        await testBase.clickOnElementByRole('combobox', this.TEAM_COMBOBOX);
        await this.programmeTeam.click();

        // Role selection
        await testBase.clickOnElementByRole('combobox', this.ROLE_COMBOBOX);
        await this.teamMember.click();
        await testBase.clickOnElementByRole('button', this.ASSIGN_ROLE_BUTTON);
        await this.logout();
        return { email: randomEmail, fullName: fullName };
    }

    async forgotPassword(storedEmail: string, testBase: TestBase): Promise<void> {
        console.log(`Starting forgot password process for: ${storedEmail}`);
        console.log(`Current URL before forgot password: ${this.page.url()}`);

        await testBase.clickOnElementByRole('link', this.FORGOT_PASSWORD_LINK);
        await this.page.waitForTimeout(2000);

        console.log(`URL after clicking forgot password link: ${this.page.url()}`);

        await testBase.enterTextToElementByRole(this.EMAIL_FIELD, storedEmail);
        await testBase.clickOnElementByRole('button', this.SEND_VERIFICATION_CODE_BUTTON);
    }

    async fetchCodeFromYopmail(storedEmail: string): Promise<string> {
        const yopmailPage = await this.page.context().newPage();

        try {
            await yopmailPage.goto('https://yopmail.com/en/', { timeout: 15000 });
            await this.handleYopmailConsent(yopmailPage);

            await yopmailPage.locator('#login').fill(storedEmail);
            await yopmailPage.keyboard.press('Enter');
            await yopmailPage.waitForTimeout(5000);

            return await this.extractVerificationCode(yopmailPage);

        } catch (error: any) {
            console.log(`YOPmail navigation failed: ${error.message}`);
            throw new Error(`Failed to fetch verification code from YOPmail: ${error.message}`);
        } finally {
            await yopmailPage.close().catch(() => {});
        }
    }

    async extractVerificationCode(yopmailPage: Page): Promise<string> {
        console.log('Starting code extraction with refresh...');
        await this.refreshYopmailInbox(yopmailPage);

        for (let attempt = 1; attempt <= 3; attempt++) {
            console.log(`Extraction attempt ${attempt}/3`);

            try {
                const inboxFrame = yopmailPage.frameLocator('#ifinbox');
                const emailCount = await inboxFrame.locator('.m').count();

                if (emailCount > 0) {
                    await inboxFrame.locator('.m').first().click();
                    await yopmailPage.waitForTimeout(2000);

                    const emailFrame = yopmailPage.frameLocator('#ifmail');
                    const content = await emailFrame.locator('body').textContent({ timeout: 8000 });
                    const match = content?.match(/(\d{6})/);

                    if (match) {
                        console.log(`Code found: ${match[0]}`);
                        return match[0];
                    }
                }

                // Use proper refresh method instead of inline click
                if (attempt < 3) {
                    console.log(`No code found, refreshing inbox...`);
                    await this.refreshYopmailInbox(yopmailPage);
                }

            } catch (error: any) {
                console.log(`Attempt ${attempt} failed: ${error.message}`);
                if (attempt < 3) {
                    await yopmailPage.waitForTimeout(2000);
                }
            }
        }

        console.log('Failed to extract verification code after 3 attempts');
        throw new Error('Unable to retrieve verification code from YOPmail after multiple attempts. Email may not have arrived or inbox refresh failed.');
    }

    async refreshYopmailInbox(yopmailPage: Page): Promise<void> {
        try {
            console.log('Refreshing YOPmail inbox...');
            await yopmailPage.waitForTimeout(5000); // Reduced from 15000

            const refreshButton = yopmailPage.locator('#refresh');
            if (await refreshButton.isVisible().catch(() => false)) {
                await refreshButton.click();
                console.log('Inbox refresh button clicked');
                await yopmailPage.waitForTimeout(3000); // Wait for refresh to complete
            } else {
                console.log('Refresh button not visible, reloading page...');
                await yopmailPage.reload({ waitUntil: 'domcontentloaded' });
                await yopmailPage.waitForTimeout(2000);
            }
        } catch (error: any) {
            console.log(`Refresh error: ${error.message}, trying page reload...`);
            try {
                await yopmailPage.reload({ waitUntil: 'domcontentloaded' });
                await yopmailPage.waitForTimeout(3000);
            } catch (reloadError: any) {
                console.log(`Page reload also failed: ${reloadError.message}`);
            }
        }
    }

    async fillFormsForNewUserCreation(testBase: TestBase): Promise<void> {
        console.log('Filling user details...');
        await this.fillUserDetails(testBase);
        await this.page.waitForTimeout(6000);
        await this.fillEmergencyContactDetails(testBase);
        await this.page.waitForTimeout(6000);
        await this.fillDiversityAndInclusionDetails(testBase);
        await this.page.waitForTimeout(2000);
        await this.logout();
        console.log('User details entered successfully');
    }

    async resetPasswordAndLogin(storedEmail: string, newPassword: string, verificationCode: string, testBase: TestBase): Promise<void> {
        console.log(`Starting password reset for: ${storedEmail}`);
        await this.enterVerificationCode(verificationCode, testBase);
        await this.clickVerifyButton(testBase);
        await this.setNewPassword(newPassword, testBase);
    }

    async enterVerificationCode(code: string, testBase: TestBase): Promise<void> {
        await testBase.enterTextToElementById('emailVerificationCode', code);
    }

    async clickVerifyButton(testBase: TestBase): Promise<void> {
        await testBase.clickOnElementByRole('button', this.VERIFY_CODE_BUTTON);
        await this.page.waitForTimeout(3000);
    }

    async setNewPassword(password: string, testBase: TestBase): Promise<void> {
        await this.continueButtonElement.waitFor({ state: 'visible', timeout: 10000 });
        await this.page.waitForTimeout(3000);
        await testBase.clickOnElementByRole('button', this.CONTINUE_BUTTON);
        console.log('Waiting for password reset form to load...');
        await this.page.waitForLoadState('networkidle', { timeout: 15000 });
        await this.page.waitForTimeout(3000);
        await this.newPasswordInput.waitFor({ state: 'visible', timeout: 60000 });
        await this.newPasswordInput.fill(password);
        await this.reenterPasswordInput.waitFor({ state: 'visible', timeout: 10000 });
        await this.reenterPasswordInput.fill(password);
        await testBase.clickOnElementByRole('button', this.CONTINUE_BUTTON);
    }

    async fillUserDetails(testBase: TestBase): Promise<void> {
        await this.page.waitForTimeout(3000);
        console.log('Waiting for user details form to load...');

        const testData = require('../data/testData.json');
        const userDetails: UserDetails = testData.testData.userContactDetails;
        await testBase.enterTextToElementByRole(this.CONTACT_NUMBER_LABEL, userDetails.telephone);
        await testBase.enterTextToElementByRole(this.ADDRESS_LINE_1_FIELD, userDetails.address);
        await testBase.enterTextToElementByRole(this.TOWN_FIELD, userDetails.town);
        await testBase.enterTextToElementByRole(this.COUNTY_FIELD, userDetails.county);
        await this.page.waitForTimeout(6000);
        await testBase.clickOnElementByRole('button', this.SAVE_CHANGES_BUTTON);
        await this.page.waitForTimeout(3000);
        await testBase.clickOnElementByRole('button', this.SAVE_CHANGES_BUTTON);
    }

    async fillEmergencyContactDetails(testBase: TestBase): Promise<void> {
        await this.page.waitForTimeout(5000);
        console.log('Waiting for emergency contact form to load...');
        const testData = require('../data/testData.json');
        const userDetails: UserDetails = testData.testData.userContactDetails;
        await testBase.enterTextToElementByRole(this.NAME_FIELD, userDetails.emergencyContactName);
        await testBase.enterTextToElementByRole(this.RELATIONSHIP_FIELD, userDetails.emergencyContactRelationship);
        await testBase.enterTextToElementByRole(this.MAIN_PHONE_NUMBER_FIELD, userDetails.emergencyContactPhone);
        await testBase.clickOnElementByRole('button', this.SAVE_CHANGES_BUTTON);
    }

    async fillDiversityAndInclusionDetails(testBase: TestBase): Promise<void> {
        await this.page.waitForTimeout(5000);
        console.log('Waiting for diversity and inclusion form to load...');

        const testData = require('../data/testData.json');
        const userDetails: UserDetails = testData.testData.userContactDetails;
        await this.selectDropdownOption(this.NATIONALITY_FIELD, userDetails.nationality);
        await this.selectDropdownOption(this.ETHNICITY_FIELD, userDetails.ethnicity);
        await this.selectDropdownOption(this.RELIGION_FIELD, userDetails.religion);
        await this.selectDropdownOption(this.PHYSICAL_MENTAL_HEALTH_LABEL, 'No');
        await this.selectDropdownOption(this.GENDER_FIELD, userDetails.gender);
        await this.selectDropdownOption(this.ARIA_LABEL_LEGAL_SEX, userDetails.legalSex);
        await this.selectDropdownOption('Sexual orientation', userDetails.sexualOrientation);
        await testBase.clickOnElementByRole('button', 'Save changes');
    }

    async clickSearchButton(): Promise<void> {
        await this.clickSearchMemberDetails.click();
    }

    async selectDropdownOption(fieldName: string, optionValue: string): Promise<void> {
        await this.page.getByRole('combobox', { name: fieldName }).first().click();
        await this.page.waitForTimeout(1000);
        await this.page.getByRole('option', { name: optionValue }).first().click();
        await this.page.waitForTimeout(500);
    }

    async searchMember(testBase: TestBase, fullName: string): Promise<string> {
        await this.page.waitForTimeout(6000);
        await testBase.clickOnElementByRole('link', 'Search member');
        await testBase.enterTextToElementByRole('search', fullName);
        await testBase.clickOnElementByRole('button', 'SEARCH button for members, It is use to search the members');
        await testBase.clickOnElementByRole('link', fullName);
        const membershipNumber = await this.membershipNumberLocator.innerText();
        console.log(`Membership number for ${fullName}: ${membershipNumber}`);
        return membershipNumber;
    }

    async findMember(testBase: TestBase, fullName: string): Promise<void> {
        let userFound = false;
        let maxPages = 5;
        let currentPage = 0;
        await this.page.waitForTimeout(3000);

        await testBase.clickOnElementByRole('columnheader', 'Name');
        await this.menuButton.click();
        await this.sortByAscMenuItem.click();
        await this.page.waitForTimeout(3000);
        while (!userFound && currentPage < maxPages) {
            currentPage++;
            console.log(`Searching for user ${fullName} on page ${currentPage}...`);

            // Check if the user link is visible on current page
            try {
                const isVisible = await this.page.getByRole('link', { name: fullName }).isVisible({ timeout: 3000 });
                if (isVisible) {
                    console.log(`User ${fullName} found on page ${currentPage}`);
                    await testBase.clickOnElementByRole('link', fullName);
                    userFound = true;
                } else {
                    // Try to go to next page
                    const nextPageExists = await this.nextPageButton.isVisible({ timeout: 2000 });

                    if (nextPageExists) {
                        console.log(`User not found on page ${currentPage}, going to next page...`);
                        await testBase.clickOnElementByRole('button', 'Go to next page');
                        await this.page.waitForTimeout(2000);
                    } else {
                        console.log('No more pages available, user not found');
                        break;
                    }
                }
            } catch (error) {
                console.log(`Error checking for user on page ${currentPage}: ${error}`);
                // Try to go to next page if current page fails
                try {
                    await testBase.clickOnElementByRole('button', 'Go to next page');
                    await this.page.waitForTimeout(2000);
                } catch {
                    console.log('Cannot navigate to next page');
                    break;
                }
            }
        }

        if (!userFound) {
            throw new Error(`User ${fullName} not found after searching ${currentPage} pages`);
        }
    }

    async searchNewlyCreateduser(testBase: TestBase, fullName: string): Promise<string> {
        const membershipNumber = await this.searchMember(testBase, fullName);
        await testBase.clickOnElementByRole('link', 'Disclosures');
        await expect(this.atlanticCell).toBeVisible({ timeout: 10000 });
        console.log('Disclosure request verified successfully - Atlantic region cell found');
        await this.page.waitForTimeout(5000);
        await testBase.clickOnElementByRole('link', 'Request disclosure');
        await this.allInOneLocator.click();
        await testBase.clickOnElementByRole('button', 'Request disclosure check');
        return membershipNumber;
    }

    async verifyDisclosureRequest(): Promise<void> {
        await this.page.waitForTimeout(5000);
        await this.refreshPage();
        await expect(this.disclosureRequestedCell).toBeVisible({ timeout: 10000 });
    }

    async navigateToMembershipSection(): Promise<void> {
        await this.page.waitForTimeout(20000);
        this.navigateTosection('TSA Membership Management');
        await this.page.waitForTimeout(10000);
        this.navigateToSubsection('Contacts');
        await this.page.waitForTimeout(10000);
    }

    async changeRoleStatusToFull(testBase: TestBase, membershipNumber: string): Promise<void> {
        await this.searchMemberInCRMAndCheckMembership(testBase, membershipNumber);
    }

    async navigateTosection(sectionName: string): Promise<void> {
        await this.page.frameLocator("#AppLandingPage").locator(`//div[text()='${sectionName}']`).click();
        await this.page.waitForTimeout(3000);
    }

    async navigateToSubsection(subsectionName: string): Promise<void> {
        await this.page.locator(`//span[text()='${subsectionName}']`).click();
    }

    async searchMemberInCRMAndCheckMembership(testBase: TestBase, membershipNumber: string): Promise<void> {
        console.log(`Searching for member with membership number: ${membershipNumber} in CRM`);
        await this.crmSearchBox.fill(membershipNumber);
        await this.page.keyboard.press('Enter');
        await this.page.waitForTimeout(5000);

        await this.firstNameSpan.dblclick();
        await this.page.waitForTimeout(5000);

        await testBase.clickOnElementByRole('tab', 'Membership');
        await this.page.waitForTimeout(5000);

        await this.firstNameSpan.dblclick();
        await this.page.waitForTimeout(5000);
        await this.teamMemberSpan.dblclick();
        await this.page.waitForTimeout(10000);

        await this.enableD365FieldByName('tsa_rolestatus');
        await this.page.waitForTimeout(7000);

        await this.selectDropdownOption('Role Status', 'Full');
        await this.page.waitForTimeout(2000);

        await testBase.clickOnElementByRole('menuitem', 'Save & Close');
        await this.page.waitForTimeout(2000);
    }

    async enableD365FieldByName(fieldName: string): Promise<void> {
        await this.page.evaluate((name) => {
            const Xrm = (window as any).Xrm;

            if (Xrm && Xrm.Page && Xrm.Page.getControl) {
                const control = Xrm.Page.getControl(name);
                if (control) {
                    control.setDisabled(false);
                    console.log(`Enabled field: ${name}`);
                } else {
                    console.warn(`Field not found: ${name}`);
                }
            } else {
                console.error('Xrm.Page not available on this page.');
            }
        }, fieldName);
    }

    async handleYopmailConsent(yopmailPage: Page): Promise<void> {
        try {
            await yopmailPage.waitForTimeout(2000);
            const consentButton = yopmailPage.getByRole('button', { name: 'Consent' });
            const isVisible = await consentButton.isVisible().catch(() => false);

            if (isVisible) {
                console.log('YOPmail consent popup detected, clicking Consent button...');
                await consentButton.click();
                await yopmailPage.waitForTimeout(1000);
                console.log('Consent popup handled successfully');
            } else {
                console.log('No YOPmail consent popup detected');
            }

        } catch (error: any) {
            console.log(`Error handling YOPmail consent: ${error.message}`);
        }
    }

    async captureFailureScreenshot(filename?: string): Promise<string> {
        try {
            const fs = require('fs');
            const path = require('path');

            // Create screenshots/failures directory if it doesn't exist
            const screenshotDir = path.join(process.cwd(), 'screenshots', 'failures');
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }

            // Generate filename if not provided
            const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('.')[0];
            const screenshotName = filename ? filename : `manual_${timestamp}.png`;
            const screenshotPath = path.join(screenshotDir, screenshotName);

            // Take screenshot
            await this.page.screenshot({
                path: screenshotPath,
                fullPage: true
            });

            console.log(`Manual screenshot saved: ${screenshotPath}`);
            return screenshotPath;

        } catch (error: any) {
            console.log('Error taking manual screenshot:', error.message);
            throw error;
        }
    }

    async takeErrorScreenshot(errorMessage: string): Promise<string> {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('.')[0];
        const filename = `error_${timestamp}_${errorMessage.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 30)}.png`;
        return await this.captureFailureScreenshot(filename);
    }
}

export default DisclosurePage;