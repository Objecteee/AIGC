# Smart Bills - 智能账单管理系统

一个基于 React + Egg.js 的现代化智能账单管理系统，集成了 AI 聊天助手功能，帮助用户更好地管理个人财务。

##  项目概述

Smart Bills 是一个功能完整的个人财务管理应用，具有以下特点：

-  **智能账单管理**：支持收入支出记录、分类管理、统计分析
-  **AI 智能助手**：集成 Coze AI 聊天机器人，提供智能财务分析
-  **移动端优化**：响应式设计，完美适配移动设备
-  **安全认证**：JWT 身份验证，保护用户数据安全
-  **数据可视化**：图表展示财务趋势和统计信息

##  技术架构

### 前端技术栈
- **框架**: React 18 + Vite
- **UI 组件库**: Zarm (移动端组件库)
- **状态管理**: Zustand
- **路由**: React Router DOM
- **HTTP 客户端**: Axios
- **图表库**: ECharts
- **样式**: Less + PostCSS
- **构建工具**: Vite

### 后端技术栈
- **框架**: Egg.js (基于 Koa.js)
- **数据库**: MySQL + Sequelize ORM
- **认证**: JWT (JSON Web Token)
- **密码加密**: bcryptjs
- **数据验证**: validate.js

### AI 集成
- **AI 平台**: Coze
- **API**: Coze Open API v2
- **功能**: 智能账单分析、财务建议

##  项目结构

```
smart-bills/
├── src/                          # 前端源码
│   ├── api/                      # API 接口
│   ├── assets/                   # 静态资源
│   ├── components/               # 公共组件
│   ├── hooks/                    # 自定义 Hooks
│   ├── router/                   # 路由配置
│   ├── store/                    # 状态管理
│   ├── utils/                    # 工具函数
│   ├── views/                    # 页面组件
│   ├── App.jsx                   # 根组件
│   └── main.jsx                  # 入口文件
├── app-server/                   # 后端源码
│   ├── app/
│   │   ├── controller/           # 控制器
│   │   ├── service/              # 业务逻辑
│   │   ├── model/                # 数据模型
│   │   ├── middleware/           # 中间件
│   │   └── router.js             # 路由配置
│   ├── config/                   # 配置文件
│   └── package.json
├── public/                       # 静态文件
├── dist/                         # 构建输出
└── package.json
```

##  快速开始

### 环境要求
- Node.js >= 18.0.0
- MySQL >= 8.0
- npm 或 yarn

### 1. 克隆项目
```bash
git clone <repository-url>
cd smart-bills
```

### 2. 安装依赖

#### 前端依赖
```bash
npm install
```

#### 后端依赖
```bash
cd app-server
npm install
```

### 3. 数据库配置

1. 创建 MySQL 数据库
```sql
CREATE DATABASE zhangben CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. 配置数据库连接
编辑 `app-server/config/config.default.js`：
```javascript
config.sequelize = {
  dialect: 'mysql',
  host: '127.0.0.1',
  port: 3306,
  database: 'zhangben',
  username: 'your_username',
  password: 'your_password',
};
```

### 4. 启动服务

#### 启动后端服务
```bash
cd app-server
npm run dev
```
后端服务将在 `http://localhost:7001` 启动

#### 启动前端服务
```bash
# 在项目根目录
npm run dev
```
前端服务将在 `http://localhost:5173` 启动

### 5. 访问应用
打开浏览器访问 `http://localhost:5173`

##  配置说明

### 前端配置

#### Vite 配置 (`vite.config.js`)
- 移动端适配：使用 `postcss-pxtorem` 进行 px 转 rem
- 路径别名：配置 `@` 指向 `src` 目录
- 样式导入：自动导入 Zarm 组件样式

#### API 配置 (`src/api/index.js`)
- 基础 URL：`http://localhost:7001`
- 请求拦截器：自动添加 JWT token
- 响应拦截器：统一错误处理

### 后端配置

#### 数据库配置 (`app-server/config/config.default.js`)
- 数据库连接参数
- Sequelize 配置
- 时区设置

#### JWT 配置
- 密钥配置
- Token 过期时间
- 刷新 Token 机制

## 📱 功能特性

### 账单管理
- ✅ 收入/支出记录
- ✅ 分类管理（餐饮、交通、购物等）
- ✅ 日期时间选择
- ✅ 备注功能
- ✅ 账单列表展示
- ✅ 账单详情查看
- ✅ 账单编辑/删除

### 数据统计
- ✅ 月度收支统计
- ✅ 分类支出分析
- ✅ 趋势图表展示
- ✅ 数据可视化

### AI 智能助手
- ✅ 智能账单分析
- ✅ 财务建议
- ✅ 个性化回答
- ✅ 同步个人账单数据
- ✅ 防抖节流优化

### 用户系统
- ✅ 用户注册/登录
- ✅ JWT 身份验证
- ✅ 密码加密存储
- ✅ 用户信息管理

##  自定义 Hooks

### useDebounce
防抖 Hook，用于防止函数频繁调用
```javascript
const { debouncedFn } = useDebounce(handleSubmit, 500);
```

### useThrottle
节流 Hook，用于限制函数调用频率
```javascript
const { throttledFn } = useThrottle(handleScroll, 300);
```

### useCozeAPI
Coze AI 聊天 API Hook
```javascript
const { messages, sendMessage, loading } = useCozeAPI();
```

##  API 接口

### 用户相关
- `POST /api/user/register` - 用户注册
- `POST /api/user/login` - 用户登录
- `GET /api/user/info` - 获取用户信息

### 账单相关
- `GET /api/bill` - 获取账单列表
- `POST /api/bill` - 创建账单
- `PUT /api/bill/:id` - 更新账单
- `DELETE /api/bill/:id` - 删除账单
- `GET /api/bill/summary` - 获取账单统计
- `GET /api/bill/daily` - 获取日统计

##  开发指南

### 代码规范
- 使用 ESLint 进行代码检查
- 遵循 React Hooks 规范
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case

### 组件开发
- 使用函数式组件 + Hooks
- 状态管理使用 Zustand
- 样式使用 CSS Modules
- 组件文档使用 JSDoc

### 数据库操作
- 使用 Sequelize ORM
- 遵循 RESTful API 设计
- 统一错误处理
- 数据验证

##  部署

### 前端部署
```bash
npm run build
```
构建产物在 `dist` 目录

### 后端部署
```bash
cd app-server
npm run start
```

### 环境变量
- `NODE_ENV`: 环境标识
- `DB_HOST`: 数据库主机
- `DB_PORT`: 数据库端口
- `DB_NAME`: 数据库名称
- `DB_USER`: 数据库用户名
- `DB_PASS`: 数据库密码
- `JWT_SECRET`: JWT 密钥


