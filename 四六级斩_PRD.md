# 四六级斩 PRD

## 1. 产品概述

### 1.1 产品名称

四六级斩

### 1.2 产品定位

四六级斩是一款面向全国大学英语四级、六级备考学生的多模块集成式 AI 英语学习工具。产品整合词汇、听力、阅读、写作、翻译和 AI 问答讲解能力，解决现有英语学习工具功能割裂、训练链路不完整的问题。

第一版重点不是完整考试系统，也不是单一题库产品，而是提供覆盖四六级核心考点的移动端练习工具箱。

### 1.3 目标用户

- 正在备考 CET-4 的大学生
- 正在备考 CET-6 的大学生

用户首次进入产品时需要选择考试类型：四级或六级。选择后作为默认学习范围，后续可在个人设置中修改。

### 1.4 第一版目标

- 搭建五个核心学习模块：词汇、听力、阅读、写作、翻译
- 提供 AI 助教能力，支持独立提问和练习页上下文提问
- 支持游客体验、登录保存进度、免费试用和月卡订阅
- AI 能力采用用户自带 API Key 模式，平台只提供调用入口、学习流程和数据服务
- 后台管理端只做基础能力，支持用户、会员订单、AI 生成题目和数据看板

## 2. 平台范围

### 2.1 学生端

第一版学生端形态：

- 微信小程序
- App

设计优先级：

- 优先手机端体验
- 页面需要响应式适配

### 2.2 管理端

管理端为 Web 后台，主要给管理员使用。

第一版只做基础管理能力，不做复杂内容运营系统。

## 3. 用户与账号

### 3.1 登录方式

第一版支持：

- 手机号验证码登录
- 微信登录

不做：

- 邮箱密码登录
- 学号或学校认证

### 3.2 游客模式

游客可以体验部分功能和样例内容。

建议规则：

- 游客可浏览部分功能和样例内容
- 涉及 AI 调用的功能需要登录并配置 API Key
- 游客不保存长期学习进度

### 3.3 免费试用

新用户注册后可免费试用平台服务。

试用周期建议：

- 7 天免费试用作为默认方案
- 可在运营活动中扩展为 30 天试用

试用用户权益：

- 可使用词汇、听力、阅读、写作、翻译和 AI 助教完整流程
- 需要绑定自己的 AI API Key 后才能使用 AI 问答、作文批改、翻译批改和 AI 生成题目
- 平台不提供免费 AI 调用额度

### 3.4 会员体系

第一版会员周期：

- 月卡

价格建议：

- 约 10 元 / 月

会员权益：

- 订阅后继续使用平台服务
- 解锁完整练习流程
- 解锁更多真题 / 题库内容
- 保存完整历史记录
- 使用用户自己的 API Key 调用 AI 能力

说明：平台不售卖 AI Token，不承诺 AI 调用次数。AI 调用费用由用户在其 API 服务商账户中自行承担。

### 3.5 用户 API Key 管理

用户需要在设置页配置自己的 AI API Key。

基础规则：

- API Key 仅用于用户本人发起的 AI 请求
- 平台需要对 API Key 加密存储
- 用户可新增、更新、删除 API Key
- 用户可选择默认模型或由系统提供推荐配置
- API Key 无效、额度不足或服务商报错时，前端需要提示用户检查配置

第一版可支持一个主流 OpenAI 兼容接口配置，后续再扩展更多服务商。

### 3.6 支付方式

第一版接入：

- 微信支付
- 支付宝

## 4. 信息架构

### 4.1 首页

首页直接展示五个核心模块入口：

- 词汇
- 听力
- 阅读
- 写作
- 翻译

不单独设置“练习”页。

### 4.2 AI 助教入口

AI 助教有两个入口：

- 独立 AI 助教页面
- 各练习页面内的“问 AI”按钮

练习页内点击“问 AI”时，需要自动带入当前题目上下文。

### 4.3 我的页面

我的页面包含：

- 登录信息
- 考试类型设置
- 会员状态
- 学习记录
- 生词本
- 设置

不在第一版展示：

- 作文批改历史入口
- 翻译批改历史入口
- AI 问答历史入口

这些历史记录可先在对应模块内查看，或作为后续版本扩展。

## 5. 功能需求

## 5.1 词汇模块

### 5.1.1 功能定位

词汇模块第一版定位为轻量背诵工具，支持自由学习、进度记录和生词收藏。

### 5.1.2 核心规则

- 用户自由选择学习数量
- 不强制每日任务
- 第一版不做复杂复习算法
- 记录已学数量
- 支持收藏 / 生词本
- 六级词表包含四级基础词，但学习重点不同

### 5.1.3 单词卡片内容

单词卡片展示：

- 英文单词
- 音标
- 发音按钮
- 中文释义
- 真题例句

### 5.1.4 交互方式

- 初始只显示英文单词
- 用户点击后展示释义、音标、发音和真题例句
- 用户可标记收藏
- 登录用户保存学习进度和生词本

## 5.2 听力模块

### 5.2.1 内容类型

第一版尽量覆盖：

- 短篇新闻
- 长对话
- 听力篇章
- 真题听力
- AI 生成听力

### 5.2.2 练习模式

支持两种模式：

- 听音频做选择题
- 精听模式

选择题数量根据材料长度决定。

### 5.2.3 答题结果

用户答题后展示：

- 正确答案
- 原文

### 5.2.4 精听模式

精听模式支持：

- 逐句播放
- 每句中文翻译

第一版不做听写功能。

### 5.2.5 音频来源

支持：

- 真题音频
- AI 生成文本后 TTS 配音

## 5.3 阅读模块

### 5.3.1 内容类型

第一版覆盖：

- 仔细阅读
- 长篇阅读 / 匹配题
- 选词填空
- 真题阅读
- AI 生成阅读

### 5.3.2 题型

支持多题型：

- 单选题
- 段落匹配题
- 选词填空

### 5.3.3 答题结果

用户答题后展示：

- 正确答案
- 原文定位
- 答案解析

### 5.3.4 AI 生成阅读

用户可选择：

- 四级 / 六级难度
- 题型

第一版不做：

- 计时模式
- 阅读文章收藏 / 保存

## 5.4 写作模块

### 5.4.1 题目来源

支持：

- 真题作文题
- AI 生成作文题
- 用户自定义作文题

### 5.4.2 批改结果

用户提交作文后，AI 返回：

- 分数
- 优化建议
- 结构建议
- 高分范文

分数形式：

- 百分制

高分范文生成方式：

- 基于用户原文改写成高分版

### 5.4.3 历史记录

- 登录用户保存作文和批改记录
- 试用期或订阅有效期内可使用批改功能
- 批改时消耗用户自己的 AI API Key 额度

### 5.4.4 作文模板库

第一版需要作文模板库，包含：

- 议论文模板
- 图表作文模板
- 书信类模板
- 其他常见四六级作文类型模板

## 5.5 翻译模块

### 5.5.1 题目来源

支持：

- 真题翻译
- AI 生成翻译段落
- 用户自定义中文段落

### 5.5.2 翻译方向

第一版只做：

- 中译英

不做：

- 英译中

### 5.5.3 批改结果

用户提交译文后，AI 返回：

- 分数
- 批改用户译文
- 高级表达替换

分数形式：

- 百分制

### 5.5.4 历史与限制

- 登录用户保存翻译记录
- 试用期或订阅有效期内可使用翻译批改功能
- 批改时消耗用户自己的 AI API Key 额度

### 5.5.5 主题分类

翻译题目需要主题分类，例如：

- 中国文化
- 经济
- 科技
- 教育
- 环境

## 5.6 AI 助教模块

### 5.6.1 功能范围

AI 助教支持：

- 用户自由提问英语学习问题
- 解释题目、答案、错因
- 改写句子
- 解释语法
- 翻译句子
- 给出学习建议

### 5.6.2 上下文提问

每个练习页面的“问 AI”按钮需要自动带入当前题目上下文，包括：

- 题干
- 选项
- 用户答案
- 正确答案
- 原文或材料内容

### 5.6.3 回答风格

AI 助教回答风格：

- 简洁直接

AI 助教不区分四级 / 六级难度。

### 5.6.4 历史与限制

- 登录用户保存 AI 问答历史
- 试用期或订阅有效期内可使用 AI 问答
- AI 问答消耗用户自己的 AI API Key 额度

## 6. 后台管理端

### 6.1 后台用户

后台只给管理员使用。

### 6.2 内容管理范围

第一版后台管理：

- AI 生成的题目
- 用户
- 会员订单

说明：词汇、真题、听力材料、阅读文章、写作题和翻译题，第一版可通过数据库脚本或开发导入维护。后台暂不做完整内容编辑系统。

### 6.3 真题组织方式

真题内容按模块拆分：

- 听力
- 阅读
- 写作
- 翻译

第一版不强调完整套卷练习。

### 6.4 AI 生成内容

AI 生成内容不需要后台审核。

规则：

- 用户实时生成
- 用户实时使用
- 后台可记录生成题目数据

### 6.5 数据看板

后台需要基础数据看板，展示：

- 用户数
- 会员数
- AI 请求量
- 订单数据
- 题目生成量

## 7. 技术方案建议

### 7.1 推荐技术栈

学生端建议：

- UniApp 或 Taro，用于同时支持微信小程序和 App
- TypeScript

管理端建议：

- React / Next.js
- Ant Design 或同类后台组件库

后端建议：

- Node.js NestJS 或 Python FastAPI
- PostgreSQL
- Redis，用于验证码、登录态、订阅状态缓存

对象存储：

- 用于听力音频、TTS 音频、题目资源文件

AI 层：

- 第一版先用 Mock AI 服务跑通流程
- 后续接入用户自带 API Key
- 后端提供统一 AI 代理层，兼容 OpenAI 风格接口
- 平台不内置付费 AI 调用额度

支付：

- 微信支付
- 支付宝

语音：

- 单词发音可优先使用 TTS 或音频资源
- 听力材料支持上传真题音频和生成 TTS 音频

### 7.2 第一版技术原则

- 先打通用户流程，再接真实 AI
- AI 接口统一抽象，支持用户自带 API Key 和后续多模型服务商扩展
- 内容结构统一，真题和 AI 生成题都按同一数据结构存储
- 学生端优先移动体验
- 管理端只实现基础运营能力

## 8. 核心数据库表设计

### 8.1 users

用户表。

核心字段：

- id
- phone
- wechat_openid
- nickname
- avatar_url
- exam_type: cet4 / cet6
- role: user / admin
- created_at
- updated_at

### 8.2 memberships

会员状态表。

核心字段：

- id
- user_id
- plan_type: monthly
- status: trialing / active / expired / canceled
- trial_started_at
- trial_ends_at
- started_at
- expires_at
- created_at
- updated_at

### 8.3 orders

会员订单表。

核心字段：

- id
- user_id
- order_no
- payment_channel: wechat / alipay
- amount
- status: pending / paid / failed / refunded
- paid_at
- created_at
- updated_at

### 8.4 user_api_keys

用户 API Key 配置表。

核心字段：

- id
- user_id
- provider: openai_compatible / other
- base_url
- api_key_encrypted
- default_model
- status: active / invalid / deleted
- last_validated_at
- created_at
- updated_at

### 8.5 ai_call_logs

AI 请求日志表。

核心字段：

- id
- user_id
- api_key_id
- source_module: assistant / listening / reading / writing / translation
- request_type: chat / writing_review / translation_review / question_generation / tts
- model
- status: success / failed
- error_code
- latency_ms
- token_usage_json
- created_at

### 8.6 vocabulary_words

词汇表。

核心字段：

- id
- word
- phonetic
- pronunciation_url
- chinese_meaning
- exam_level: cet4 / cet6 / both
- real_exam_example
- created_at
- updated_at

### 8.7 user_word_progress

用户词汇学习进度表。

核心字段：

- id
- user_id
- word_id
- status: learned / favorite
- first_seen_at
- last_seen_at
- created_at
- updated_at

### 8.8 listening_materials

听力材料表。

核心字段：

- id
- title
- exam_level: cet4 / cet6
- material_type: news / conversation / passage / real_exam / ai_generated
- audio_url
- transcript
- translation
- source_type: real_exam / ai_generated
- created_at
- updated_at

### 8.9 listening_questions

听力题目表。

核心字段：

- id
- material_id
- question_text
- options_json
- correct_answer
- explanation
- created_at
- updated_at

### 8.10 reading_materials

阅读材料表。

核心字段：

- id
- title
- exam_level: cet4 / cet6
- reading_type: careful_reading / matching / cloze / real_exam / ai_generated
- content
- source_type: real_exam / ai_generated
- created_at
- updated_at

### 8.11 reading_questions

阅读题目表。

核心字段：

- id
- material_id
- question_type: single_choice / matching / cloze
- question_text
- options_json
- correct_answer
- source_location
- explanation
- created_at
- updated_at

### 8.12 writing_prompts

作文题目表。

核心字段：

- id
- title
- prompt_text
- exam_level: cet4 / cet6
- source_type: real_exam / ai_generated / user_custom
- created_at
- updated_at

### 8.13 writing_reviews

作文批改记录表。

核心字段：

- id
- user_id
- prompt_id
- custom_prompt_text
- essay_text
- score
- optimization_suggestions
- structure_suggestions
- high_score_version
- created_at

### 8.14 writing_templates

作文模板表。

核心字段：

- id
- title
- template_type
- exam_level: cet4 / cet6 / both
- content
- created_at
- updated_at

### 8.15 translation_prompts

翻译题目表。

核心字段：

- id
- title
- chinese_text
- exam_level: cet4 / cet6
- topic: culture / economy / technology / education / environment / other
- source_type: real_exam / ai_generated / user_custom
- created_at
- updated_at

### 8.16 translation_reviews

翻译批改记录表。

核心字段：

- id
- user_id
- prompt_id
- custom_chinese_text
- user_translation
- score
- review_result
- advanced_expressions
- created_at

### 8.17 ai_chat_sessions

AI 问答会话表。

核心字段：

- id
- user_id
- title
- source_module: assistant / vocabulary / listening / reading / writing / translation
- created_at
- updated_at

### 8.18 ai_chat_messages

AI 问答消息表。

核心字段：

- id
- session_id
- role: user / assistant
- content
- context_json
- created_at

### 8.19 generated_questions

AI 生成题目记录表。

核心字段：

- id
- user_id
- module_type: listening / reading / writing / translation
- exam_level: cet4 / cet6
- question_type
- prompt_params_json
- generated_content_json
- created_at

## 9. MVP 边界

### 9.1 第一版必须做

- 手机号验证码登录
- 微信登录
- 四级 / 六级首次选择与设置修改
- 首页五个模块入口
- 词汇学习、生词收藏、学习记录
- 听力选择题、精听模式
- 阅读多题型练习
- 写作题目、作文提交、基于用户 API Key 的 AI 批改
- 翻译题目、译文提交、基于用户 API Key 的 AI 批改
- AI 助教页面和练习页问 AI
- 游客体验
- 7 天免费试用
- 月卡订阅状态
- 用户 API Key 配置、加密存储和有效性校验
- 微信支付和支付宝
- 管理端用户、订单、AI 生成题目、数据看板

### 9.2 第一版暂不做

- 复杂复习算法
- 每日学习计划
- 完整套卷考试模式
- 阅读计时模式
- 阅读收藏
- 听写功能
- 邮箱密码登录
- 学校 / 学号认证
- 完整内容运营后台
- 平台自购 AI Token 并分发给用户
- 多服务商 API Key 配置
- 复杂学习数据统计

## 10. 待确认事项

- 第一版具体支持哪一种 OpenAI 兼容 API 服务商配置
- 词汇、真题、听力音频的版权和内容来源
- 用户 API Key 的加密存储、安全合规和隐私提示
- 免费试用最终采用 7 天还是 30 天
- 10 元 / 月订阅价格是否需要区分学生优惠或活动价
- 微信小程序和 App 是否同时首发，还是先选择一个作为开发优先级
- 后台是否后续扩展为完整题库管理系统
