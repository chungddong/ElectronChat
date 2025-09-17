const { app, BrowserWindow } = require('electron');

function createWindow() {
  // 브라우저 윈도우를 생성합니다
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // 앱의 index.html을 로드합니다
  mainWindow.loadFile('index.html');
}

// 이 메서드는 Electron이 초기화를 마치고
// 브라우저 윈도우를 생성할 준비가 되었을 때 호출됩니다
app.whenReady().then(createWindow);

// 모든 윈도우가 닫혔을 때 앱을 종료합니다
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});