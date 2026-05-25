# Nabi Pilates - 線上預約系統

優雅的身心運動體驗 - Nabi Pilates 線上預約系統

## ✨ 功能特性

- 📅 **智慧日期選擇器** - 美觀的自訂日期選擇組件
- ⏰ **靈活時間選擇** - 上午 10:00 至晚上 21:00
- 🎯 **多種課程類型**
  - 首次體驗課 (墊上/器械)
  - 一對一正式課程 (墊上/器械)
  - 一對二正式課程
- 👤 **用戶管理**
  - 登入/登出
  - 個人預約記錄
  - 預約取消
- 🎛️ **管理後台**
  - 查看所有預約
  - 管理員密碼保護
- 📱 **響應式設計** - 完美適配手機/平板/桌面

## 🔑 管理員登入

**密碼:** `nabiadmin`

## 🚀 快速開始

### 前提條件
- Node.js 14+
- npm 或 yarn

### 安裝

```bash
# 安裝依賴
npm install
```

### 開發模式

```bash
npm run dev
```

然後打開 http://localhost:3000

### 構建生產版本

```bash
npm run build
```

### 預覽生產版本

```bash
npm run preview
```

## 📁 項目結構

```
.
├── index.html              # HTML 入口
├── src/
│   ├── main.jsx           # React 入口
│   ├── App.jsx            # 主應用組件
│   └── index.css          # 全域樣式
├── package.json           # 項目依賴
├── vite.config.js         # Vite 配置
├── tailwind.config.js     # Tailwind 配置
└── postcss.config.js      # PostCSS 配置
```

## 🛠️ 技術棧

- **React 18** - UI 框架
- **Vite** - 快速構建工具
- **Tailwind CSS** - 樣式框架
- **Lucide React** - 圖標庫
- **Firebase** - 後端服務（可選）

## 📝 使用說明

1. **首頁** - 瀏覽應用介紹
2. **登入** - 使用名字和電話號碼登入
3. **預約課程** - 選擇日期、時間和課程類型
4. **我的預約** - 查看和取消預約
5. **管理後台** - 使用密碼 `nabiadmin` 查看所有預約

## 🎨 顏色主題

- 主要色：`#9cb1ce` (Nabi 藍)
- 背景色：`#f8fafd`
- 文字色：`#4a5568`

## 📄 許可

MIT License

## 👨‍💻 開發者

Nabi Pilates
