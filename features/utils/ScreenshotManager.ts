import * as fs from 'fs';
import * as path from 'path';

/**
 * Utility class for managing screenshots in the failures directory
 */
export class ScreenshotManager {
    private static readonly SCREENSHOT_DIR = path.join(process.cwd(), 'screenshots', 'failures');
    
    /**
     * Ensure the screenshots/failures directory exists
     */
    static ensureScreenshotDirectory(): void {
        if (!fs.existsSync(this.SCREENSHOT_DIR)) {
            fs.mkdirSync(this.SCREENSHOT_DIR, { recursive: true });
            console.log(`Created screenshots directory: ${this.SCREENSHOT_DIR}`);
        }
    }
    
    /**
     * Clean old screenshots (older than specified days)
     */
    static cleanOldScreenshots(daysToKeep: number = 7): void {
        try {
            const cutoffDate = new Date();
            cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
            
            if (!fs.existsSync(this.SCREENSHOT_DIR)) {
                console.log('Screenshots directory does not exist, nothing to clean');
                return;
            }
            
            const files = fs.readdirSync(this.SCREENSHOT_DIR);
            let deletedCount = 0;
            
            files.forEach(file => {
                const filePath = path.join(this.SCREENSHOT_DIR, file);
                const stats = fs.statSync(filePath);
                
                if (stats.mtime < cutoffDate) {
                    fs.unlinkSync(filePath);
                    deletedCount++;
                    console.log(`Deleted old screenshot: ${file}`);
                }
            });
            
            console.log(`Cleaned ${deletedCount} old screenshots (older than ${daysToKeep} days)`);
        } catch (error: any) {
            console.error('Error cleaning old screenshots:', error.message);
        }
    }
    
    /**
     * List all screenshots in the failures directory
     */
    static listScreenshots(): string[] {
        try {
            if (!fs.existsSync(this.SCREENSHOT_DIR)) {
                return [];
            }
            
            return fs.readdirSync(this.SCREENSHOT_DIR)
                .filter(file => file.endsWith('.png'))
                .sort((a, b) => {
                    const aPath = path.join(this.SCREENSHOT_DIR, a);
                    const bPath = path.join(this.SCREENSHOT_DIR, b);
                    const aStats = fs.statSync(aPath);
                    const bStats = fs.statSync(bPath);
                    return bStats.mtime.getTime() - aStats.mtime.getTime();
                });
        } catch (error: any) {
            console.error('Error listing screenshots:', error.message);
            return [];
        }
    }
    
    /**
     * Get screenshot info including size and date
     */
    static getScreenshotInfo(): Array<{name: string, size: number, date: Date, path: string}> {
        const screenshots = this.listScreenshots();
        
        return screenshots.map(file => {
            const filePath = path.join(this.SCREENSHOT_DIR, file);
            const stats = fs.statSync(filePath);
            
            return {
                name: file,
                size: stats.size,
                date: stats.mtime,
                path: filePath
            };
        });
    }
    
    /**
     * Generate a formatted screenshot filename
     */
    static generateScreenshotName(prefix: string = 'screenshot', suffix?: string): string {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('.')[0];
        const suffixPart = suffix ? `_${suffix.replace(/[^a-zA-Z0-9]/g, '_')}` : '';
        return `${prefix}_${timestamp}${suffixPart}.png`;
    }
}

// Export as default for easy import
export default ScreenshotManager;