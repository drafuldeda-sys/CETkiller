# 四六级斩开发状态

## 1. 项目目标

四六级斩是一款面向大学英语四级、六级备考学生的 AI 英语学习工具。产品覆盖词汇、听力、阅读、写作、翻译和 AI 助教。

当前商业模式已经调整为：

- 用户自带 AI API Key
- 平台不售卖 AI Token，不承担模型调用成本
- 平台提供学习流程、题库内容、记录服务、订阅服务
- 新用户免费试用，默认 7 天，可运营扩展到 30 天
- 月卡订阅价格暂定约 10 元 / 月

## 2. 当前完成状态

### 2.1 产品文档

已完成 PRD：

- `四六级斩_PRD.md`

PRD 已包含：

- 产品定位
- 目标用户
- 学生端功能范围
- AI Key 自带模式
- 免费试用与月卡订阅
- 后台基础能力
- 推荐技术栈
- 核心数据库表
- MVP 边界
- 待确认事项

### 2.2 静态原型

已完成静态可点击 MVP：

- `index.html`
- `styles.css`
- `app.js`

静态原型能力：

- 首页五个模块入口
- 四级 / 六级切换
- 首次进入选择考试类型
- 免费试用状态
- API Key 配置弹窗
- 月卡订阅模拟开通
- 词汇卡片
- 生词本
- 学习记录
- 听力示例练习
- 阅读示例练习
- 写作批改占位
- 翻译批改占位
- AI 助教占位

静态原型状态存储：

- 使用浏览器 `localStorage`

### 2.3 Taro 工程

已创建正式前端工程：

- `taro-app/`

技术栈：

- Taro `3.6.35`
- React `18.2.0`
- TypeScript `5.4.5`
- webpack `5.88.2`

关键文件：

- `taro-app/package.json`
- `taro-app/config/index.ts`
- `taro-app/src/app.tsx`
- `taro-app/src/app.config.ts`
- `taro-app/src/app.scss`
- `taro-app/src/pages/home/index.tsx`
- `taro-app/src/pages/home/index.scss`
- `taro-app/src/pages/module/index.tsx`
- `taro-app/src/pages/profile/index.tsx`
- `taro-app/src/pages/api-key/index.tsx`
- `taro-app/src/data/modules.ts`
- `taro-app/src/hooks/useAppState.ts`
- `taro-app/src/components/PageHeader.tsx`
- `taro-app/src/components/ModuleCard.tsx`
- `taro-app/src/components/ServiceStrip.tsx`
- `taro-app/src/components/PracticePanel.tsx`
- `taro-app/src/components/ResultPanel.tsx`
- `taro-app/src/components/OptionButton.tsx`
- `taro-app/src/components/SettingsRow.tsx`
- `taro-app/src/services/storage.ts`
- `taro-app/src/types/domain.ts`

当前 Taro 版本实现：

- 已拆分真实页面路由：首页、模块练习页、我的页、API Key 设置页
- 已迁移静态 MVP 的主要交互
- 使用 Taro Storage 模拟状态持久化
- 支持 H5 构建
- 支持微信小程序构建
- 已抽出基础共享模块：模块元数据、应用状态 Hook、顶部栏、模块卡片、订阅状态条、练习面板、结果面板、选项按钮、设置行

### 2.4 后端文档与工程骨架

已完成后端 API 契约与数据库设计文档：

- `docs/API_CONTRACT.md`
- `docs/DATABASE_SCHEMA.md`

已创建 NestJS 后端工程骨架：

- `backend/`

当前后端工程实现：

- 基础 NestJS 应用结构
- 配置加载与 `.env.example`
- 全局 API 前缀 `api/v1`
- 全局 ValidationPipe
- 健康检查接口：
  - `GET /api/v1/health`
  - `GET /api/v1/health/ready`
- PostgreSQL / TypeORM 配置与迁移骨架
- Redis 客户端模块骨架
- 按 API 契约预留业务模块目录：
  - auth
  - users
  - memberships
  - orders
  - payments
  - ai
  - vocabulary
  - listening
  - reading
  - writing
  - translation
  - study
  - admin

## 3. 已验证命令

在 `taro-app/` 目录下已验证：

```bash
npm.cmd run typecheck
npm.cmd run build:h5
npm.cmd run build:weapp
```

结果：

- TypeScript 类型检查通过
- H5 构建通过
- 微信小程序构建通过

备注：

- H5 构建有入口包体积 warning，目前不影响 MVP。
- npm audit 报告 Taro 3.x 依赖链存在漏洞，正式上线前需要评估升级或锁定安全版本。

在 `backend/` 目录下已验证：

```bash
npm.cmd run typecheck
npm.cmd run build
```

结果：

- TypeScript 类型检查通过
- 后端构建通过

## 4. 当前目录结构

```text
.
├── DEVELOPMENT_STATUS.md
├── 四六级斩_PRD.md
├── index.html
├── styles.css
├── app.js
├── .gitignore
├── docs/
│   ├── API_CONTRACT.md
│   └── DATABASE_SCHEMA.md
├── backend/
│   ├── package.json
│   ├── package-lock.json
│   ├── nest-cli.json
│   ├── tsconfig.json
│   ├── tsconfig.build.json
│   ├── .env.example
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── config/
│       ├── database/
│       ├── redis/
│       └── modules/
└── taro-app/
    ├── package.json
    ├── package-lock.json
    ├── project.config.json
    ├── tsconfig.json
    ├── babel.config.js
    ├── config/
    │   └── index.ts
    └── src/
        ├── app.tsx
        ├── app.config.ts
        ├── app.scss
        ├── components/
        │   ├── ModuleCard.tsx
        │   ├── OptionButton.tsx
        │   ├── PageHeader.tsx
        │   ├── PracticePanel.tsx
        │   ├── ResultPanel.tsx
        │   ├── ServiceStrip.tsx
        │   └── SettingsRow.tsx
        ├── data/
        │   └── modules.ts
        ├── hooks/
        │   └── useAppState.ts
        ├── pages/
        │   ├── home/
        │   │   ├── index.tsx
        │   │   ├── index.scss
        │   │   └── index.config.ts
        │   ├── module/
        │   │   ├── index.tsx
        │   │   └── index.config.ts
        │   ├── profile/
        │   │   ├── index.tsx
        │   │   └── index.config.ts
        │   └── api-key/
        │       ├── index.tsx
        │       └── index.config.ts
        ├── services/
        │   └── storage.ts
        └── types/
            └── domain.ts
```

## 5. 关键产品决策

### 5.1 第一版平台

- 微信小程序
- App
- 管理端 Web 后台

当前已先做 Taro 工程，优先覆盖微信小程序和 H5 验证。

### 5.2 学生端模块

第一版覆盖：

- 词汇
- 听力
- 阅读
- 写作
- 翻译
- AI 助教

首页采用五个核心模块入口，不单独设置“练习”页。

### 5.3 账号与订阅

计划支持：

- 手机号验证码登录
- 微信登录
- 7 天免费试用
- 月卡订阅，约 10 元 / 月

### 5.4 AI 能力

AI 调用模式：

- 用户配置自己的 API Key
- 第一版优先支持 OpenAI 兼容接口
- 平台后端作为 AI 代理层
- API Key 必须后端加密存储
- 前端不应长期明文保存真实生产 Key

当前原型阶段：

- 静态原型和 Taro 工程仅本地模拟 API Key 配置
- 尚未接真实 AI API

### 5.5 内容来源

计划来源：

- 真题 / 公开资料整理
- AI 生成练习题

注意：

- 真题、听力音频、词表版权需要上线前确认。

## 6. 当前缺口

距离真实可上线产品还缺：

- 真实页面路由拆分
- 更细粒度业务组件化
- 后端业务接口实现
- 用户登录
- 微信登录
- 手机验证码
- API Key 加密存储
- AI 代理层
- 学习记录接口
- 生词本接口
- 题库数据导入
- 词表数据
- 听力音频资源
- 阅读题库
- 写作题库
- 翻译题库
- 订阅支付
- 微信支付
- 支付宝
- 后台管理端
- 用户协议
- 隐私协议
- 小程序备案 / 审核材料

## 7. 推荐下一步

优先顺序：

1. 实现 API Key 安全方案
   - 后端加密存储
   - 前端只展示是否已配置
   - 不回传完整 Key
   - AI 请求统一走后端代理

2. 实现后端基础领域模块
   - 用户
   - 订阅
   - API Key
   - 学习记录
   - 词汇 / 生词本

3. 创建数据库实体与首个迁移
   - enums
   - users
   - memberships
   - user_api_keys
   - study_events

4. 继续细化前端业务组件
   - 词汇练习组件
   - 听力练习组件
   - 阅读练习组件
   - AI 文本提交组件

## 8. 恢复上下文步骤

如果后续上下文丢失或开启新会话，先读取：

1. `DEVELOPMENT_STATUS.md`
2. `四六级斩_PRD.md`
3. `taro-app/src/pages/home/index.tsx`
4. `taro-app/src/pages/module/index.tsx`
5. `taro-app/src/hooks/useAppState.ts`
6. `taro-app/src/services/storage.ts`

然后执行：

```bash
cd taro-app
npm.cmd run typecheck
npm.cmd run build:h5
npm.cmd run build:weapp
```

如果这些命令通过，就说明当前前端工程处于可继续开发状态。
