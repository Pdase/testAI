import { Given, When, Then } from '@cucumber/cucumber';
import { StepBase } from './StepBase';

let stepBase: StepBase;
let storedEmail: string;
let userFullName: string;
let membershipNumber: string;

Given('the user is logged in to scouts application',{timeout: 300000}, async function () {
    stepBase = new StepBase(this.page);
    await stepBase.loginPage.login(stepBase);
});

When('the user adds a {string} to teams for country {string}', async function (memberType: string, country: string) {
    const userData = await stepBase.disclosurePage.createANewTeamMember(memberType, country, stepBase.testBase);
    storedEmail = userData.email;
    userFullName = userData.fullName;
    console.log('Team member created with email:', storedEmail);
    console.log('Team member full name1:', userFullName);
});

When('the new user registers himself',{timeout: 300000}, async function () {
    await stepBase.disclosurePage.forgotPassword(storedEmail, stepBase.testBase);
    const verificationCode = await stepBase.disclosurePage.fetchCodeFromYopmail(storedEmail);
    await stepBase.disclosurePage.resetPasswordAndLogin(storedEmail, stepBase.testBase.config.defaultPassword, verificationCode, stepBase.testBase);
    await stepBase.disclosurePage.fillFormsForNewUserCreation(stepBase.testBase);
});

When('the user searches the newly registered user and raises a disclosure request', async function () {
    await stepBase.loginPage.loginExistingURL();
    membershipNumber = await stepBase.disclosurePage.searchNewlyCreateduser(stepBase.testBase, userFullName);
});

Then('disclosure request should be raised successfully for the member', async function () {
    await stepBase.disclosurePage.verifyDisclosureRequest();
});

Then('the user logs in to CRM and searches for the member by membership number and the user updates the role status to Full in CRM for the member',{timeout: 300000},async function () {
    await stepBase.loginPage.navigateToDynamicsCRM();
    await stepBase.disclosurePage.navigateToMembershipSection();
    await stepBase.disclosurePage.changeRoleStatusToFull(stepBase.testBase, membershipNumber);
});