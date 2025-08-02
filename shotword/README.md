# ShotWord - AI单词拍照学习应用

##  项目简介

ShotWord 是一个基于AI的智能单词学习应用，通过拍照识别图片内容，自动生成相应的英文单词、例句和解释，帮助用户进行沉浸式英语学习。

###  核心功能
- **图片识别**: 上传或拍摄图片，AI自动分析图片内容
- **单词生成**: 智能识别图片中最具代表性的英文单词（A1-A2级别）
- **例句生成**: 结合图片内容生成相关例句
- **语音播放**: 支持英文单词和例句的语音播放
- **详细解释**: 提供单词的详细解释和互动问答

##  技术栈

### 前端技术
- **框架**: React 18.3.1
- **构建工具**: Vite 5.4.1
- **包管理器**: pnpm
- **代码规范**: ESLint 9.9.0
- **样式**: CSS3

### AI服务
- **图像识别**: Moonshot AI (moonshot-v1-8k-vision-preview)
- **语音合成**: 字节跳动 OpenSpeech API
- **API代理**: Vite 开发服务器代理配置

## 项目结构

```
shotword/
├── public/                 # 静态资源目录
│   └── vite.svg
├── src/                    # 源代码目录
│   ├── components/         # 组件目录
│   │   └── PictureCard/    # 图片卡片组件
│   │       ├── index.jsx   # 组件主文件
│   │       └── style.css   # 组件样式
│   ├── lib/               # 工具库
│   │   └── audio.js       # 音频处理工具
│   ├── assets/            # 资源文件
│   │   └── react.svg
│   ├── App.jsx            # 主应用组件
│   ├── App.css            # 应用样式
│   ├── main.jsx           # 应用入口
│   └── index.css          # 全局样式
├── package.json           # 项目配置
├── vite.config.js         # Vite配置
├── eslint.config.js       # ESLint配置
└── README.md              # 项目说明
```

##  快速开始

### 环境要求
- Node.js >= 16.0.0
- pnpm >= 7.0.0

### 安装依赖
```bash
# 安装 pnpm (如果未安装)
npm install -g pnpm

# 安装项目依赖
pnpm install
```

### 环境配置
1. 在项目根目录创建 `.env.local` 文件
2. 添加以下环境变量：
```env
VITE_KIMI_API_KEY=your_moonshot_api_key_here
```

### 启动开发服务器
```bash
# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview

# 代码检查
pnpm lint
```

##  核心组件说明

### App.jsx - 主应用组件
- **状态管理**: 管理单词、例句、解释、音频等应用状态
- **API调用**: 集成Moonshot AI进行图像识别和内容生成
- **组件通信**: 通过props向子组件传递数据和回调函数

### PictureCard - 图片卡片组件
- **图片上传**: 支持本地图片选择和预览
- **音频播放**: 集成音频播放功能
- **UI展示**: 展示识别结果和交互元素

##  API配置

### Moonshot AI API
- **端点**: `https://api.moonshot.cn/v1/chat/completions`
- **模型**: `moonshot-v1-8k-vision-preview`
- **功能**: 图像内容分析和英文单词生成

### OpenSpeech API
- **端点**: `https://openspeech.bytedance.com`
- **功能**: 文本转语音服务
- **代理配置**: 通过Vite开发服务器代理

##  功能特性详解

### 1. 智能图像识别
- 支持JPG、JPEG、PNG、GIF格式
- 自动分析图片内容
- 生成A1-A2级别的英文单词

### 2. 学习内容生成
- **单词**: 图片最具代表性的英文单词
- **例句**: 结合图片内容的简单例句
- **解释**: 详细的中文解释和互动问答

### 3. 音频功能
- 支持英文单词和例句的语音播放
- 基于字节跳动OpenSpeech API
- 自动生成音频URL

### 4. 交互体验
- 图片预览功能
- 详细内容展开/收起
- 响应式设计

##  数据流

```
用户上传图片 → 转换为Base64 → Moonshot AI分析 → 
生成JSON响应 → 解析数据 → 更新UI状态 → 
生成音频 → 播放功能
```

##  组件设计原则

### 状态管理
- **父组件**: 负责持有状态和API请求
- **子组件**: 消费数据，通过回调函数通知父组件
- **数据流**: 单向数据流，props向下传递，回调向上传递

### 组件通信
- **Props**: 父组件向子组件传递数据
- **回调函数**: 子组件向父组件传递事件
- **状态提升**: 共享状态提升到最近的共同父组件

##  部署说明

### 开发环境
```bash
pnpm dev
```
访问 `http://localhost:5173`

### 生产环境
```bash
pnpm build
pnpm preview
```

### 环境变量
确保在生产环境中正确配置：
- `VITE_KIMI_API_KEY`: Moonshot AI API密钥

##  开发指南

### 代码规范
- 使用ESLint进行代码检查
- 遵循React Hooks规范
- 组件文件结构：`index.jsx` + `style.css`

### 调试技巧
- 使用浏览器开发者工具
- 查看控制台日志输出
- 检查网络请求状态

##  更新日志

### v0.0.0
- 初始版本发布
- 基础图片识别功能
- 单词生成和例句功能
- 音频播放功能

---

**注意**: 使用前请确保已正确配置API密钥，并遵守相关API的使用条款和限制。 