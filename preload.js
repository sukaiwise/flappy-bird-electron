// Preload script - 在主进程和渲染进程之间建立安全的桥梁
const { contextBridge, ipcRenderer } = require('electron');

// 暴露安全的 API 到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 获取应用版本
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  // 平台信息
  platform: process.platform,
  
  // 游戏相关功能（未来扩展）
  saveGame: (data) => {
    // 将来可以在这里实现存档功能
    console.log('Saving game:', data);
  },
  
  loadGame: () => {
    // 将来可以在这里实现读档功能
    return null;
  }
});

// 添加 DOM 就绪监听，确保页面加载完成
window.addEventListener('DOMContentLoaded', () => {
  console.log('Flappy Bird Desktop loaded successfully!');
  console.log('Platform:', process.platform);
});