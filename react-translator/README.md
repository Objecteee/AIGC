# React Translator - 多语言翻译应用

一个基于 **Transformers.js** 和 **React** 构建的现代化多语言翻译应用，支持200种语言的实时翻译。

##  功能特性

- **多语言支持**: 支持200种语言的互译，基于FLORES-200数据集
- **实时翻译**: 使用Web Workers进行后台处理，提供流畅的用户体验
- **进度显示**: 实时显示模型加载进度
- **现代化UI**: 简洁美观的用户界面
- **离线运行**: 基于Transformers.js，可在浏览器中离线运行
- **响应式设计**: 适配各种设备屏幕

##  技术栈

### 前端技术
- **React 18.2.0** - 现代化的React框架
- **Vite 4.3.2** - 快速的构建工具
- **Transformers.js 2.0.0** - 浏览器端机器学习库
- **Web Workers** - 后台处理翻译任务

### 开发工具
- **ESLint** - 代码质量检查
- **TypeScript类型支持** - 更好的开发体验

##  项目结构

```
react-translator/
├── public/
├── src/
│   ├── components/
│   │   ├── LanguageSelector.jsx    # 语言选择器组件
│   │   └── Progress.jsx            # 进度条组件
│   ├── App.jsx                     # 主应用组件
│   ├── App.css                     # 应用样式
│   ├── main.jsx                    # 应用入口
│   ├── index.css                   # 全局样式
│   └── worker.js                   # Web Worker翻译处理
├── index.html                      # HTML模板
├── package.json                    # 项目配置
├── vite.config.js                  # Vite配置
└── README.md                       # 项目文档
```

##  快速开始

### 环境要求
- Node.js 16.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖
```bash
# 克隆项目
git clone <repository-url>
cd react-translator

# 安装依赖
npm install
```

### 开发模式
```bash
# 启动开发服务器
npm run dev
```

应用将在 `http://localhost:5173` 启动

### 构建生产版本
```bash
# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

### 代码检查
```bash
# 运行ESLint检查
npm run lint
```

##  使用说明

### 基本使用
1. **选择语言**: 在页面顶部选择源语言和目标语言
2. **输入文本**: 在左侧文本框中输入要翻译的内容
3. **开始翻译**: 点击"Translate"按钮
4. **查看结果**: 翻译结果将显示在右侧文本框中

### 支持的语言
应用支持200种语言，包括但不限于：
- 英语 (English)
- 中文 (简体/繁体)
- 法语 (French)
- 德语 (German)
- 西班牙语 (Spanish)
- 日语 (Japanese)
- 韩语 (Korean)
- 阿拉伯语 (Arabic)
- 俄语 (Russian)
- 等等...

### 首次使用
- 首次访问时，应用会自动下载翻译模型
- 模型下载进度会实时显示
- 下载完成后，翻译功能即可正常使用

##  核心组件说明

### App.jsx
主应用组件，负责：
- 管理应用状态
- 处理Web Worker通信
- 渲染用户界面

### worker.js
Web Worker文件，负责：
- 加载Transformers.js模型
- 执行翻译任务
- 向主线程发送进度更新

### LanguageSelector.jsx
语言选择器组件，提供：
- 200种语言的下拉选择
- 支持源语言和目标语言切换

### Progress.jsx
进度条组件，显示：
- 模型加载进度
- 文件下载状态

##  技术亮点

### Web Workers架构
- 使用Web Workers进行后台翻译处理
- 避免阻塞主线程，提供流畅的用户体验
- 支持实时进度反馈

### Transformers.js集成
- 基于Xenova/nllb-200-distilled-600M模型
- 支持200种语言的互译
- 浏览器端离线运行

### 单例模式
- 翻译管道使用单例模式
- 避免重复加载模型
- 提高应用性能

##  故障排除

### 常见问题

**Q: 模型加载失败怎么办？**
A: 检查网络连接，确保能够访问模型文件。首次加载可能需要较长时间。

**Q: 翻译速度慢怎么办？**
A: 这是正常现象，模型在浏览器中运行需要一定时间。首次翻译后速度会有所提升。

**Q: 页面显示异常怎么办？**
A: 尝试刷新页面，或清除浏览器缓存后重试。

##  开发说明

### 添加新功能
1. 在`src/components/`目录下创建新组件
2. 在`App.jsx`中引入并使用
3. 更新相关样式文件

### 修改翻译模型
在`worker.js`中修改`MyTranslationPipeline`类的配置：
```javascript
static model = 'your-model-name';
```

### 自定义样式
- 全局样式：修改`src/index.css`
- 组件样式：修改`src/App.css`


---

**注意**: 首次使用需要下载翻译模型，请确保网络连接正常。模型文件较大，下载可能需要几分钟时间。 