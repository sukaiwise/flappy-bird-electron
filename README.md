# 🐦 Flappy Bird Desktop

基于 Electron 的 Flappy Bird 桌面游戏应用。

## 简介

这是一个使用 Electron 和 HTML5 Canvas 开发的 Flappy Bird 桌面游戏。游戏包含完整的小鸟飞行、管道穿越、分数统计和碰撞检测等功能。

## 功能特点

- 🎮 完整的 Flappy Bird 游戏体验
- 🖥️ 桌面应用，无需浏览器
- ⌨️ 支持键盘操作（空格键、方向键）
- 🖱️ 支持鼠标点击操作
- 📊 实时分数显示
- 🔄 游戏结束后可重新开始
- 🎨 精美的图形和动画效果
- 🔒 安全的 Electron 主进程架构

## 技术栈

- **Electron** - 桌面应用框架（v30.5.1）
- **HTML5 Canvas** - 游戏渲染
- **JavaScript** - 游戏逻辑
- **CSS3** - 样式和布局

## 项目结构

```
flappy-bird-electron/
├── index.html          # 游戏界面（渲染进程）
├── main.js             # Electron 主进程
├── preload.js          # 预加载脚本
├── package.json        # 项目配置
└── assets/
    └── icon.ico        # 应用图标
```

## 安装和运行

### 环境要求

- Node.js 16+
- npm 或 yarn
- Windows / macOS / Linux

### 开发模式

```bash
# 安装依赖
npm install

# 运行应用
npm start
```

### 构建发布版本

```bash
# 构建 Windows 安装包（推荐）
npm run dist

# 构建 Windows 便携版本
npm run pack

# 构建 macOS 版本
npm run build-mac

# 构建 Linux 版本
npm run build-linux

# 构建所有平台
npm run build
```

构建完成后，安装包位于 `dist/` 目录：
- Windows: `Flappy Bird Setup 1.0.0.exe`
- macOS: `Flappy Bird-1.0.0.dmg`
- Linux: `Flappy Bird-1.0.0.AppImage`, `flappy-bird-desktop_1.0.0_amd64.deb`

## 操作方式

- **空格键** - 让小鸟跳跃
- **↑键（方向键上）** - 让小鸟跳跃
- **鼠标点击** - 让小鸟跳跃
- **开始按钮** - 开始新游戏

## 游戏机制

- 小鸟受重力影响不断下落
- 点击或按键使小鸟向上跳跃
- 避开绿色管道
- 每通过一个管道得 10 分
- 撞到管道或地面游戏结束
- 游戏结束后可重新开始

## 窗口配置

| 配置项 | 值 |
|--------|-----|
| 宽度 | 450px |
| 高度 | 750px |
| 最小宽度 | 450px |
| 最小高度 | 750px |
| 可调整大小 | 否 |
| 全屏 | 否 |

## 构建配置

### Windows (NSIS 安装包)
- 目标架构: x64
- 支持选择安装目录
- 创建桌面快捷方式
- 创建开始菜单快捷方式

### macOS
- 目标架构: x64, arm64 (Apple Silicon)
- 支持 dmg 和 zip 格式

### Linux
- 目标架构: x64, arm64
- 支持 AppImage 和 deb 格式

## 安全性

- 禁用 Node.js 集成（保护渲染进程）
- 禁用远程模块
- 启用上下文隔离
- 阻止外部链接导航
- 阻止新窗口创建

## 自定义图标

要添加自定义应用图标：

1. **Windows**: 准备 `icon.ico` 文件（256x256 或更大），放入 `assets/` 目录
2. **macOS**: 准备 `icon.icns` 文件，放入 `assets/` 目录
3. **Linux**: 准备 `icon.png` 文件（512x512），放入 `assets/` 目录

## 许可证

MIT License

---

祝你游戏愉快！🎉
