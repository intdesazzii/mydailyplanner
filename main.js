const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1100, height: 800, autoHideMenuBar: true, icon: 'icon-512.png',
    webPreferences: { backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required' } });
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
