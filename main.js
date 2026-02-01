const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

// 保持窗口对象的全局引用，防止被垃圾回收
let mainWindow;

// 游戏窗口配置
const GAME_WIDTH = 450;
const GAME_HEIGHT = 750;

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    minWidth: GAME_WIDTH,
    minHeight: GAME_HEIGHT,
    maxWidth: GAME_WIDTH,
    maxHeight: GAME_HEIGHT,
    resizable: false,              // 固定窗口大小，适合游戏
    fullscreenable: false,         // 禁用全屏，保持游戏体验
    center: true,                  // 窗口居中显示
    show: false,                   // 先隐藏，加载完成后再显示
    backgroundColor: '#87CEEB',    // 天空蓝背景，匹配游戏主题
    autoHideMenuBar: true,         // 自动隐藏菜单栏
    frame: true,                   // 显示窗口边框和标题栏
    title: 'Flappy Bird',
    webPreferences: {
      nodeIntegration: false,      // 安全：禁用 Node.js 集成
      contextIsolation: false,     // 禁用上下文隔离以避免问题
      sandbox: false,              // 禁用沙盒以支持完整功能
      allowRunningInsecureContent: false,
      webSecurity: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // 加载游戏 HTML 文件
  mainWindow.loadFile('index.html');

  // 窗口加载完成后显示（防止闪烁）
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // 可选：开发时打开开发者工具
    // mainWindow.webContents.openDevTools();
  });

  // 窗口关闭时的处理
  mainWindow.on('closed', () => {
    console.log('窗口已关闭');
    mainWindow = null;
  });
  
  // 阻止外部链接导航，保持应用内
  mainWindow.webContents.on('will-navigate', (event, url) => {
    console.log('导航到:', url);
    if (url !== mainWindow.webContents.getURL()) {
      event.preventDefault();
      require('electron').shell.openExternal(url);
    }
  });
  
  // 错误处理
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
    console.error('加载失败:', errorCode, errorDescription);
  });
  
  mainWindow.webContents.on('did-finish-load', () => {
    console.log('页面加载完成');
  });
}

// Electron 应用生命周期

// 当 Electron 完成初始化并准备创建浏览器窗口时调用
app.whenReady().then(() => {
  createWindow();

  // macOS: 当应用被激活时（点击 dock 图标），如果没有窗口则创建新窗口
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// 当所有窗口关闭时退出应用（Windows/Linux）
app.on('window-all-closed', () => {
  console.log('所有窗口已关闭');
  // macOS 上通常应用会保持活动状态，直到用户用 Cmd + Q 明确退出
  if (process.platform !== 'darwin') {
    console.log('退出应用...');
    app.quit();
  }
});

// 应用即将退出时的清理
app.on('before-quit', () => {
  // 可以在这里保存游戏状态或执行清理
  console.log('Flappy Bird is quitting...');
});

// 处理 IPC 消息（如果需要与渲染进程通信）
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

// 安全：阻止新窗口创建
app.on('web-contents-created', (event, contents) => {
  contents.on('new-window', (event, navigationUrl) => {
    event.preventDefault();
    require('electron').shell.openExternal(navigationUrl);
  });
});