import * as fs from 'fs';
import * as path from 'path';

export class FileCleanupManager {
    private static readonly MAX_FILES_TO_KEEP = 1;
    
    static cleanupOldFiles(directoryPath: string, maxFiles: number = this.MAX_FILES_TO_KEEP, fileExtensions: string[] = []): void {
        try {
            if (!fs.existsSync(directoryPath)) {
                console.log(`Directory does not exist: ${directoryPath}`);
                return;
            }

            const files = fs.readdirSync(directoryPath)
                .map(fileName => {
                    const filePath = path.join(directoryPath, fileName);
                    const stats = fs.statSync(filePath);
                    return {
                        name: fileName,
                        path: filePath,
                        mtime: stats.mtime,
                        extension: path.extname(fileName).toLowerCase()
                    };
                })
                .filter(file => {
                    if (fileExtensions.length > 0) {
                        return fileExtensions.includes(file.extension);
                    }
                    return true;
                })
                .filter(file => fs.statSync(file.path).isFile());

            files.sort((a, b) => b.mtime.getTime() - a.mtime.getTime());

            const filesToDelete = files.slice(maxFiles);
            
            if (filesToDelete.length > 0) {
                console.log(`Cleaning up ${filesToDelete.length} old files from ${directoryPath}`);
                
                filesToDelete.forEach(file => {
                    try {
                        fs.unlinkSync(file.path);
                        console.log(`Deleted: ${file.name}`);
                    } catch (error: any) {
                        console.log(`Error deleting ${file.name}: ${error.message}`);
                    }
                });
                
                const remainingFiles = files.slice(0, maxFiles);
                if (remainingFiles.length > 0) {
                    console.log(`Kept ${remainingFiles.length} latest files`);
                }
            } else {
                console.log(`No cleanup needed in ${directoryPath} (${files.length} files <= ${maxFiles} limit)`);
            }
            
        } catch (error: any) {
            console.log(`Error during cleanup of ${directoryPath}: ${error.message}`);
        }
    }

    static ensureDirectories(): void {
        const screenshotsDir = path.join(process.cwd(), 'screenshots');
        const screenshotsFailuresDir = path.join(screenshotsDir, 'failures');
        const videosDir = path.join(process.cwd(), 'videos');
        const videosFailuresDir = path.join(videosDir, 'failures');

        if (!fs.existsSync(screenshotsDir)) {
            fs.mkdirSync(screenshotsDir, { recursive: true });
        }
        if (!fs.existsSync(screenshotsFailuresDir)) {
            fs.mkdirSync(screenshotsFailuresDir, { recursive: true });
        }
        if (!fs.existsSync(videosDir)) {
            fs.mkdirSync(videosDir, { recursive: true });
        }
        if (!fs.existsSync(videosFailuresDir)) {
            fs.mkdirSync(videosFailuresDir, { recursive: true });
        }
    }

    static cleanupFailureFiles(): void {
        this.ensureDirectories();
        
        const screenshotsPath = path.join(process.cwd(), 'screenshots', 'failures');
        const videosPath = path.join(process.cwd(), 'videos', 'failures');
        
        console.log('Starting cleanup of failure files...');
        
        this.cleanupOldFiles(screenshotsPath, 1, ['.png', '.jpg', '.jpeg']);
        this.cleanupOldFiles(videosPath, 1, ['.webm', '.mp4']);
        
        console.log('Cleanup completed');
    }

    static getDirectorySize(directoryPath: string): string {
        try {
            if (!fs.existsSync(directoryPath)) {
                return '0 MB';
            }

            let totalSize = 0;
            const files = fs.readdirSync(directoryPath);
            
            files.forEach(fileName => {
                const filePath = path.join(directoryPath, fileName);
                const stats = fs.statSync(filePath);
                if (stats.isFile()) {
                    totalSize += stats.size;
                }
            });

            const sizeInMB = (totalSize / (1024 * 1024)).toFixed(2);
            return `${sizeInMB} MB`;
            
        } catch (error: any) {
            return 'Unknown';
        }
    }

    static logStorageUsage(): void {
        const screenshotsPath = path.join(process.cwd(), 'screenshots', 'failures');
        const videosPath = path.join(process.cwd(), 'videos', 'failures');
        
        const screenshotsSize = this.getDirectorySize(screenshotsPath);
        const videosSize = this.getDirectorySize(videosPath);
        
        console.log('Storage Usage:');
        console.log(`Screenshots: ${screenshotsSize}`);
        console.log(`Videos: ${videosSize}`);
    }
}