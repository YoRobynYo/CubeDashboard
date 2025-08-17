const { app, BrowserWindow } = require('electron');
const path = require('path');
const fs = require('fs');

// Create main window
function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
        show: false, // Wait until ready to show
    });

    const isDev = process.env.NODE_ENV === 'development' || process.env.ELECTRON_IS_DEV === 'true';
    
    // Fix: Use path.join to properly construct the path to index.html
    const indexPath = path.join(__dirname, 'CubeProject', 'index.html');

    console.log(`Environment: ${isDev ? 'Development' : 'Production'}`);
    console.log(`Loading file: ${indexPath}`);
    console.log(`File exists: ${fs.existsSync(indexPath)}`);
    
    // Check if file exists before loading
    if (!fs.existsSync(indexPath)) {
        console.error(`HTML file not found at: ${indexPath}`);
        return;
    }
    
    // Fix: Use loadFile for local HTML files, not loadURL
    win.loadFile(indexPath);

    win.once('ready-to-show', () => {
        win.show();
        if (isDev) win.webContents.openDevTools();
    });

    win.webContents.on('did-fail-load', (event, code, desc, url) => {
        console.error(`Failed to load: ${url} (${desc})`);
        if (isDev) {
            console.log('Retrying in 3 seconds...');
            setTimeout(() => win.loadFile(indexPath), 3000);
        }
    });

    return win;
}

app.whenReady().then(() => {
    createWindow();
    
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});