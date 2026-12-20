const { app, BrowserWindow } = require('electron');
function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800,
    backgroundColor: '#0A0A0A',
    autoHideMenuBar: true,
    icon: 'icons/icon-512.png'
  });
  win.loadFile('index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
