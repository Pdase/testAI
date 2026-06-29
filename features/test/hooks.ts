import { Before, After, BeforeAll, AfterAll, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import ScreenshotManager from '../utils/ScreenshotManager';
import { FileCleanupManager } from '../utils/FileCleanupManager';

setDefaultTimeout(300000);

let browser: Browser;
let context: BrowserContext;

BeforeAll(async function () {
    ScreenshotManager.ensureScreenshotDirectory();
    ScreenshotManager.cleanOldScreenshots(7);
    FileCleanupManager.cleanupFailureFiles();
    FileCleanupManager.logStorageUsage();
    
    browser = await chromium.launch({ 
        headless: false,
        channel: 'chrome',
        timeout: 300000 
    });
});

Before(async function () {
    FileCleanupManager.ensureDirectories();
    
    const videosDir = path.join(process.cwd(), 'videos1');

    context = await browser.newContext({ 
        ignoreHTTPSErrors: true,
        recordVideo: {
            dir: videosDir,
            size: { width: 1280, height: 720 }
        }
    });
    
    context.setDefaultTimeout(300000);
    context.setDefaultNavigationTimeout(300000);
    
    const page = await context.newPage();
    
    // Set page timeouts
    page.setDefaultTimeout(60000);
    page.setDefaultNavigationTimeout(60000);
    
    // Set up the page in world context
    this.page = page;
});

After(async function (scenario: any) {
    const isTestFailed = scenario.result.status === 'FAILED';
    
    if (isTestFailed && this.page && !this.page.isClosed()) {
        try {
            const tags = scenario.pickle.tags?.map((tag: any) => tag.name.replace('@', '')) || [];
            const tagName = tags.length > 0 ? tags[0] : 'noTag';
            const screenshotName = ScreenshotManager.generateScreenshotName('failed_test', tagName);
            const screenshotPath = path.join(process.cwd(), 'screenshots', 'failures', screenshotName);
            
            await this.page.screenshot({ 
                path: screenshotPath,
                fullPage: true 
            });
            
            console.log(`Screenshot saved: ${screenshotPath}`);
            
            const screenshot = fs.readFileSync(screenshotPath);
            this.attach(screenshot, 'image/png');
            
        } catch (error: any) {
            console.log('Error taking screenshot:', error.message);
        }
    }

    try {
        if (this.page && !this.page.isClosed()) {
            await this.page.close();
        }
    } catch (error: any) {
        console.log('Error closing page:', error.message);
    }
    
    try {
        if (context) {
            await context.close();
            
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const videoPath = await this.page?.video()?.path();
            
            if (videoPath && fs.existsSync(videoPath)) {
                if (isTestFailed) {
                    const tags = scenario.pickle.tags?.map((tag: any) => tag.name.replace('@', '')) || [];
                    const tagName = tags.length > 0 ? tags[0] : 'noTag';
                    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('.')[0];
                    const failureVideoName = `failed_${timestamp}_${tagName}.webm`;
                    const failureVideoPath = path.join(process.cwd(), 'videos', 'failures', failureVideoName);
                    
                    fs.renameSync(videoPath, failureVideoPath);
                    console.log(`Video saved: ${failureVideoPath}`);
                    
                    const videoBuffer = fs.readFileSync(failureVideoPath);
                    this.attach(videoBuffer, 'video/webm');
                } else {
                    fs.unlinkSync(videoPath);
                    console.log('Video deleted (test passed)');
                }
            }
        }
    } catch (error: any) {
        console.log('Error handling video:', error.message);
    }
});

AfterAll(async function () {
    console.log('Final cleanup after test run...');
    FileCleanupManager.cleanupFailureFiles();
    FileCleanupManager.logStorageUsage();
    
    if (browser) {
        await browser.close();
    }
});