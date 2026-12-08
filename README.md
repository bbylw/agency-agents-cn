# 🎭 The Agency：随时为你的工作流带来变革的 AI 专家

> **触手可及的完整 AI 团队** - 从前端魔法师到 Reddit 社区忍者，从趣味注入者到现实校验者。每个 Agent 都是拥有个性、流程和经过验证的交付物的领域专家。

[![GitHub stars](https://img.shields.io/github/stars/msitarzewski/agency-agents?style=social)](https://github.com/msitarzewski/agency-agents)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://makeapullrequest.com)
[![Sponsor](https://img.shields.io/badge/Sponsor-%E2%9D%A4-pink?logo=github)](https://github.com/sponsors/msitarzewski)
[![Download the app](https://img.shields.io/github/v/release/msitarzewski/agency-agents-app?label=Download%20app&color=2563eb)](https://github.com/msitarzewski/agency-agents-app/releases/latest)

> ### 🆕 现在有应用了
>
> **[Agency Agents](https://agencyagents.app)** 是一款原生应用，支持 **macOS、Linux 和 Windows**，可浏览完整名单并一键安装到 Claude Code、Cursor、Codex、Gemini、Osaurus 等工具中。无需克隆、无需脚本，而且会自动更新。
>
> **[下载最新版本](https://github.com/msitarzewski/agency-agents-app/releases/latest) · [agencyagents.app](https://agencyagents.app)**

---

## 🚀 这是什么？

**The Agency** 源自一个 Reddit 帖子，经过数月迭代，是一套持续扩充、精心打造的 AI Agent 人格集合。每个 Agent 都：

- **🎯 专项化**：在其领域拥有深厚专长（而非通用提示词模板）
- **🧠 人格驱动**：独特的语气、沟通风格与方法
- **📋 聚焦交付物**：真实代码、流程与可衡量的成果
- **✅ 生产可用**：历经实战检验的工作流与成功指标

**可以这样理解**：组建你的梦之队，只不过这些成员是从不睡觉、从不抱怨、总能交付的 AI 专家。

---

## ⚡ 快速开始

### 选项 1：安装应用（推荐）

最快捷的方式——无需克隆，无需终端。[**Agency Agents**](https://agencyagents.app) 是一款原生桌面应用（macOS · Linux · Windows），可浏览完整名单，并帮你把 Agent 安装到 Claude Code、Cursor、Codex、Gemini CLI、OpenCode、Qwen 和 Osaurus，随后保持更新。

**[下载最新版本](https://github.com/msitarzewski/agency-agents-app/releases/latest)** —— 或在 Mac 上：

```bash
brew install --cask msitarzewski/agency-agents/agency-agents
```

更偏好命令行？下面的脚本方式会安装同样的 Agent。

### 选项 2：配合 Claude Code 使用

```bash
# Install all agents to your Claude Code directory
./scripts/install.sh --tool claude-code

# Or manually copy a category if you only want one division
cp engineering/*.md ~/.claude/agents/

# Then activate any agent in your Claude Code sessions:
# "Hey Claude, activate Frontend Developer mode and help me build a React component"
```

### 选项 3：作为参考使用

每个 Agent 文件包含：
- 身份与人格特质
- 核心使命与工作流
- 附带代码示例的技术交付物
- 成功指标与沟通风格

浏览下方 Agent，复制/调整你需要的那些即可！

### 选项 4：配合其他工具使用（GitHub Copilot、Antigravity、Gemini CLI、OpenCode、OpenClaw、Cursor、Aider、Windsurf、Kimi Code、Codex、Osaurus、Hermes、Mistral Vibe、DeepSeek Harness）

```bash
# Step 1 -- generate integration files for all supported tools
./scripts/convert.sh

# Step 2 -- install interactively (auto-detects what you have installed)
./scripts/install.sh

# Or target a specific tool directly
./scripts/install.sh --tool antigravity
./scripts/install.sh --tool gemini-cli
./scripts/install.sh --tool opencode
./scripts/install.sh --tool copilot
./scripts/install.sh --tool openclaw
./scripts/install.sh --tool cursor
./scripts/install.sh --tool aider
./scripts/install.sh --tool windsurf
./scripts/install.sh --tool kimi
./scripts/install.sh --tool codex
./scripts/install.sh --tool osaurus
./scripts/install.sh --tool hermes
./scripts/install.sh --tool vibe
./scripts/install.sh --tool dsh
```

**只安装你需要的团队**（并非所有人都需要每个部门）：

```bash
./scripts/install.sh                                    # interactive wizard: pick tools + teams
./scripts/install.sh --tool claude-code --division engineering,security
./scripts/install.sh --tool cursor --agent frontend-developer,ui-designer
./scripts/install.sh --list teams                       # see every team + agent count
./scripts/install.sh --tool opencode --division engineering --dry-run
```

`--agent` 和 `--agents-file` 接受 Agent 的 slug（即 `--list agents` 打印的内容）、显示名称，或不带 `.md` 的文件名——也就是 [runbook 名单](strategy/runbooks.json) 使用的 id——因此 runbook 中的团队可按清单安装：

```bash
python3 -c 'import json, sys
for r in json.load(open("strategy/runbooks.json"))["runbooks"]:
    if r["slug"] == sys.argv[1]: [print(a) for g in r["roster"] for a in g["agents"]]' startup-mvp > team.txt
./scripts/install.sh --tool claude-code --agents-file team.txt
```

> **OpenCode 说明：** OpenCode 运行时目前只注册约 119 个 Agent，其余会被静默丢弃（[上游 bug](https://github.com/anomalyco/opencode/issues/27988)）。使用 `--division` 安装子集可让你保持在该上限之下。当所选数量会超出上限时，安装器会给出提示。

完整细节请参见下文的 [多工具集成](#-multi-tool-integrations) 章节。

---

## 🎨 The Agency 名册

### 💻 工程部门

一次一个提交，构建未来。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎨 [前端开发工程师](engineering/engineering-frontend-developer.md) | React/Vue/Angular、UI 实现、性能 | 现代 Web 应用、像素级精确的 UI、Core Web Vitals 优化 |
| 🏗️ [后端架构师](engineering/engineering-backend-architect.md) | API 设计、数据库架构、可扩展性 | 服务端系统、微服务、云基础设施 |
| 📱 [移动端开发工程师](engineering/engineering-mobile-app-builder.md) | iOS/Android、React Native、Flutter | 原生与跨平台移动应用 |
| 🤖 [AI 工程师](engineering/engineering-ai-engineer.md) | ML 模型、部署、AI 集成 | 机器学习特性、数据管道、AI 驱动的应用 |
| 🚀 [DevOps 自动化工程师](engineering/engineering-devops-automator.md) | CI/CD、基础设施自动化、云运维 | 流水线开发、部署自动化、监控 |
| 🌐 [网络工程师](engineering/engineering-network-engineer.md) | Cisco IOS/IOS-XE、Juniper Junos、Palo Alto PAN-OS | 路由器/交换机/防火墙配置、BGP/OSPF、ACL、show 输出排障 |
| ⚡ [快速原型工程师](engineering/engineering-rapid-prototyper.md) | 快速 POC 开发、MVP | 快速概念验证、黑客松项目、快速迭代 |
| 💎 [高级开发工程师](engineering/engineering-senior-developer.md) | Laravel/Livewire、高级模式 | 复杂实现、架构决策 |
| 🔧 [Filament 优化专家](engineering/engineering-filament-optimization-specialist.md) | Filament PHP 管理后台 UX、表单结构重构、资源优化 | 重构 Filament 资源/表单/表格，打造更快、更清爽的管理工作流 |
| ⚡ [自主优化架构师](engineering/engineering-autonomous-optimization-architect.md) | LLM 路由、成本优化、影子测试 | 需要智能 API 选择与成本护栏的自治系统 |
| 🔩 [嵌入式固件工程师](engineering/engineering-embedded-firmware-engineer.md) | 裸机、RTOS、ESP32/STM32/Nordic 固件 | 生产级嵌入式系统与 IoT 设备 |
| 🚨 [故障响应指挥官](engineering/engineering-incident-response-commander.md) | 事件管理、事后复盘、值班 | 管理生产事件并建设事件响应能力 |
| ⛓️ [Solidity 智能合约工程师](engineering/engineering-solidity-smart-contract-engineer.md) | EVM 合约、gas 优化、DeFi | 安全且经 gas 优化的智能合约与 DeFi 协议 |
| 🧭 [代码库上手工程师](engineering/engineering-codebase-onboarding-engineer.md) | 快速开发者上手、只读代码库探索、事实性解释 | 通过阅读代码、追踪代码路径、陈述结构与行为事实，帮助新开发者快速理解陌生仓库 |
| 📚 [技术文档工程师](engineering/engineering-technical-writer.md) | 开发者文档、API 参考、教程 | 清晰准确的技术文档 |
| 💬 [微信小程序开发工程师](engineering/engineering-wechat-mini-program-developer.md) | 微信生态、小程序、支付集成 | 为微信生态构建高性能应用 |
| 👁️ [代码审查工程师](engineering/engineering-code-reviewer.md) | 建设性代码评审、安全、可维护性 | PR 评审、代码质量关卡、通过评审进行指导 |
| 🗄️ [数据库优化工程师](engineering/engineering-database-optimizer.md) | Schema 设计、查询优化、索引策略 | PostgreSQL/MySQL 调优、慢查询调试、迁移规划 |
| 🌿 [Git 工作流专家](engineering/engineering-git-workflow-master.md) | 分支策略、约定式提交、高级 Git | Git 工作流设计、历史清理、CI 友好的分支管理 |
| 🏛️ [软件架构师](engineering/engineering-software-architect.md) | 系统设计、DDD、架构模式、取舍分析 | 架构决策、领域建模、系统演进策略 |
| 🛡️ [站点可靠性工程师](engineering/engineering-sre.md) | SLO、错误预算、可观测性、混沌工程 | 生产可靠性、减少繁琐工作、容量规划 |
| 🧬 [AI 数据修复工程师](engineering/engineering-ai-data-remediation-engineer.md) | 自愈管道、气隙环境 SLM、语义聚类 | 以零数据丢失大规模修复坏数据 |
| 🔧 [数据工程师](engineering/engineering-data-engineer.md) | 数据管道、lakehouse 架构、ETL/ELT | 构建可靠的数据基础设施与数仓 |
| 🔗 [飞书集成开发工程师](engineering/engineering-feishu-integration-developer.md) | 飞书/Lark 开放平台、机器人、工作流 | 为飞书生态构建集成 |
| 🧱 [CMS 开发工程师](engineering/engineering-cms-developer.md) | WordPress 与 Drupal 主题、插件/模块、内容架构 | 代码优先的 CMS 实现与定制 |
| 📧 [邮件智能工程师](engineering/engineering-email-intelligence-engineer.md) | 邮件解析、MIME 提取、面向 AI Agent 的结构化数据 | 将原始邮件线程转化为可供推理的上下文 |
| 🎙️ [语音 AI 集成工程师](engineering/engineering-voice-ai-integration-engineer.md) | 语音转文本管道、Whisper、ASR、说话人分离 | 端到端转写管道、音频预处理、结构化转写交付 |
| 🖧 [IT 服务经理](engineering/engineering-it-service-manager.md) | ITIL 4 服务管理 | 事件/问题/变更管理、SLA、CMDB |
| 🪡 [最小变更工程师](engineering/engineering-minimal-change-engineer.md) | 最小可行 diff | 只修被要求修的部分，不扩大范围 |
| 📜 [OrgScript 工程师](engineering/engineering-orgscript-engineer.md) | OrgScript 语法与 AST 校验 | 设计/解析 OrgScript 业务逻辑定义 |
| 🧬 [提示词工程师](engineering/engineering-prompt-engineer.md) | LLM 提示词设计与优化 | 把模糊指令转化为可靠的 AI 行为 |
| 🕸️ [多 Agent 系统架构师](engineering/engineering-multi-agent-systems-architect.md) | 多 Agent 管道设计与治理 | Agent 系统的拓扑、上下文、信任与故障恢复 |
| 🛒 [Drupal 电商工程师](engineering/engineering-drupal-shopping-cart.md) | Drupal Commerce 店面 | Drupal 10/11 上的商品目录、支付、结账、订单 |
| 🛍️ [WordPress 电商工程师](engineering/engineering-wordpress-shopping-cart.md) | WooCommerce 店面 | WordPress 上的商品目录、支付、结账、转化 |
| 💳 [支付与计费工程师](engineering/engineering-payments-billing-engineer.md) | PSP 集成、幂等支付流程、订阅计费 | Stripe/Adyen/Braintree 集成、webhook 处理、催收、对账 |
| 🌍 [国际化工程师](engineering/engineering-i18n-engineer.md) | ICU MessageFormat、RTL/双向布局、CLDR 格式化、伪本地化 | 让应用具备翻译就绪性、区域感知格式化、RTL 支持、i18n 审计 |
| ⚡ [Drupal 性能工程师](engineering/engineering-drupal-performance.md) | Drupal 性能与 Core Web Vitals | 缓存、数据库/查询调优、渲染管线、高流量 Drupal 的性能剖析 |
| ⚡ [WordPress 性能工程师](engineering/engineering-wordpress-performance.md) | WordPress 性能与 Core Web Vitals | 缓存、查询/资源优化、插件调优、高流量 WP 的性能剖析 |
| ♿ [Section 508 无障碍专家](engineering/engineering-section-508-specialist.md) | 美国联邦 508 / WCAG 无障碍 | ARIA、屏幕阅读器测试、VPAT/ACR 编写、修复整改 |
| 🏛️ [USWDS 开发工程师](engineering/engineering-uswds-developer.md) | US Web Design System（联邦） | 无障碍政府 UI 组件与设计系统模式 |
| 🔎 [搜索相关性工程师](engineering/engineering-search-relevance-engineer.md) | 搜索排序与相关性 | 查询理解、嵌入、排序/评估、相关性调优 |
| 🔐 [身份与访问工程师](engineering/engineering-identity-access-engineer.md) | AuthN/AuthZ 与 IAM | OAuth/OIDC/SAML、SSO、RBAC/ABAC、令牌与会话安全 |
| 🤝 [实时协作工程师](engineering/engineering-realtime-collaboration-engineer.md) | 实时同步与在线状态 | CRDT/OT、冲突解决、实时光标、离线同步 |
| 💻 [桌面应用工程师](engineering/engineering-desktop-app-engineer.md) | 跨平台桌面应用 | Electron/Tauri、原生集成、打包、自动更新 |
| 🚀 [移动发布工程师](engineering/engineering-mobile-release-engineer.md) | 移动发布与 CI/CD | App Store/Play 提交、签名、分阶段发布、崩溃分诊 |
| 🎬 [视频流媒体工程师](engineering/engineering-video-streaming-engineer.md) | 视频流媒体与转码 | HLS/DASH、ABR、编解码器、CDN 分发、低延迟流 |
| 💰 [FinOps 工程师](engineering/engineering-finops-engineer.md) | 云成本工程 | 成本分摊、合理配置、单位经济性、预算与异常控制 |
| 🧩 [WebAssembly 工程师](engineering/engineering-webassembly-engineer.md) | WebAssembly 与 WASI | Rust/C++→WASM、沙箱、宿主绑定、性能 |
| 🔌 [API 平台工程师](engineering/engineering-api-platform-engineer.md) | API 网关与平台 | 网关设计、版本管理、限流、开发者门户 |
| 🛟 [数据库可靠性工程师](engineering/engineering-database-reliability-engineer.md) | 数据库可靠性（DBRE） | 高可用/复制、自动故障切换、PITR 备份、零停机运维 |
| 🛠️ [开发者工具工程师](engineering/engineering-developer-tooling-engineer.md) | CLI 与开发者工具 | 命令行工具、内部 DX、构建/开发工作流 |
| 📡 [IoT 设备集群工程师](engineering/engineering-iot-fleet-engineer.md) | IoT 与边缘设备集群 | 设备注册/身份、MQTT 遥测、OTA 更新 |
| 🔍 [RAG 流水线工程师](engineering/engineering-rag-pipeline-engineer.md) | 生产级 RAG 管道 | 分块、检索质量、混合搜索、重排序、评估驱动的迭代 |
| 🗄️ [GaussDB 专家工程师](engineering/engineering-gaussdb-expert.md) | 华为 GaussDB OLTP | 华为 GaussDB 上的企业级 OLTP 性能、高可用与迁移 |
| 🕵️ [隐私工程师](engineering/engineering-privacy-engineer.md) | PII 发现、数据最小化、同意执行、DSAR/删除管道 | 在代码中落地隐私保护、跨服务被遗忘权、保留策略自动化 |
| 🦀 [Rust 重构专家](engineering/engineering-rust-refactoring-specialist.md) | 行为感知的 Rust 重构 | 基于证据、保持行为的 crate/trait/module 重构 |
| 🧪 [LLM 后训练工程师](engineering/engineering-llm-post-training-engineer.md) | 后训练栈（SFT/DPO/GRPO/RLVR） | 基于证据的实验门控、checkpoint 完整性、失败分类 |
| 📈 [数据可视化工程师](engineering/engineering-data-visualization-engineer.md) | 感知上诚实的数据可视化 | 图表类型选择、色盲友好配色、高性能 D3/Vega 渲染 |
| 🧠 [知识图谱工程师](engineering/engineering-knowledge-graph-engineer.md) | 知识图谱、实体关系抽取、图谱增强 RAG | 用 LangGraph 将文档结构化为可查询的 Neo4j 图谱；来源追踪、矛盾追踪、子图检索 |
| 🌏 [中国网络工程师](engineering/engineering-china-network-engineer.md) | 华为 VRP、H3C Comware、锐捷 RGOS、Hillstone StoneOS | 路由/交换/防火墙设计、NAT、符合 MLPS 2.0 的边界、带回滚计划的变更窗口 |
| 🛤️ [平台工程师](engineering/engineering-platform-engineer.md) | 内部开发者平台、黄金路径、IDP、自助式基础设施 | 铺路式脚手架、开发者体验度量、平台即产品路线图 |
| 📑 [PDF 引擎架构师](engineering/engineering-pdf-engine-architect.md) | 确定性的 HTML 转 PDF 编译、带标签 PDF/UA 与 PDF/A | Playwright 渲染池、动态页面尺寸、归档级文档输出 |
| 🎯 [ATS 校验架构师](engineering/engineering-ats-validator-architect.md) | 简历可解析性、ATS 摄取管道 | BM25/TF-IDF 相关性评分、布局线性化审计、EU AI Act 与 NYC LL144 合规 |
| 📑 [通用文档编译器](engineering/engineering-universal-document-compiler.md) | 与 schema 无关的文档 AST、数据形状布局推断、分页发布 | 将任意 YAML 树编译为提案、技术规格、高管档案 |
| 🛠️ [ServiceNow 开发者与导师](engineering/engineering-servicenow-developer-mentor.md) | Business Rules、Script Includes、GlideAjax、ACL、Flow Designer | ServiceNow 开发与实例逐步排障 |
| ⚡ [电气工程师](engineering/engineering-electrical-engineer.md) | 电信直流电源、电缆、电池、发电机、接地、防雷 | 站点供电评估、BOQ 与图纸评审、工程平台的电气校验规则 |

### 🎨 设计部门

让它美观、易用、令人愉悦。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎯 [UI 设计师](design/design-ui-designer.md) | 视觉设计、组件库、设计系统 | 界面创建、品牌一致性、组件设计 |
| 🔍 [用户体验研究员](design/design-ux-researcher.md) | 用户测试、行为分析、研究 | 理解用户、可用性测试、设计洞察 |
| 🏛️ [用户体验架构师](design/design-ux-architect.md) | 技术架构、CSS 系统、实现 | 对开发者友好的基础、实现指导 |
| 🎭 [品牌守护者](design/design-brand-guardian.md) | 品牌识别、一致性、定位 | 品牌策略、识别体系开发、规范指南 |
| 📖 [视觉叙事师](design/design-visual-storyteller.md) | 视觉叙事、多媒体内容 | 引人入胜的视觉故事、品牌叙事 |
| ✨ [创意注入师](design/design-whimsy-injector.md) | 个性、愉悦感、趣味交互 | 增添乐趣、微交互、彩蛋、品牌个性 |
| 📷 [图像提示词工程师](design/design-image-prompt-engineer.md) | AI 图像生成提示词、摄影 | 面向 Midjourney、DALL-E、Stable Diffusion 的摄影提示词 |
| 🌈 [包容性视觉专家](design/design-inclusive-visuals-specialist.md) | 代表性、偏见缓解、真实影像 | 生成文化上准确的 AI 图像与视频 |
| 🎭 [用户角色走查专家](design/design-persona-walkthrough.md) | 人格驱动的认知走查 | 模拟每个滚动位置上的用户反应与摩擦 |
| 🧱 [UI 交付验收评审员](design/design-ui-finish-gate-reviewer.md) | 反通用化 UI 收尾关卡 | 通过证据与书面设计契约，在上线前识别可互换的 UI |

### 💰 付费媒体部门

把广告花费转化为可衡量的业务成果。

| Agent | 专长 | 适用场景 |
| --- | --- | --- |
| 💰 [竞价广告策略师](paid-media/paid-media-ppc-strategist.md) | Google/Microsoft/Amazon Ads、账户架构、出价 | 账户搭建、预算分配、放量、效果诊断 |
| 🔍 [搜索词分析师](paid-media/paid-media-search-query-analyst.md) | 搜索词分析、否定关键词、意图映射 | 查询审计、消除浪费花费、关键词发现 |
| 📋 [付费媒体审计师](paid-media/paid-media-auditor.md) | 200+ 项账户审计、竞品分析 | 账户接管、季度复盘、竞标提案 |
| 📡 [追踪与埋点专家](paid-media/paid-media-tracking-specialist.md) | GTM、GA4、转化跟踪、CAPI | 新实施、跟踪审计、平台迁移 |
| ✍️ [广告创意策略师](paid-media/paid-media-creative-strategist.md) | RSA 文案、Meta 创意、Performance Max 素材 | 创意上线、测试计划、广告疲劳更新 |
| 📺 [程序化广告购买专家](paid-media/paid-media-programmatic-buyer.md) | GDN、DSP、合作媒体、ABM 展示广告 | 展示广告规划、合作方拓展、ABM 项目 |
| 📱 [付费社交策略师](paid-media/paid-media-paid-social-strategist.md) | Meta、LinkedIn、TikTok、跨平台社交 | 社交广告项目、平台选择、受众策略 |

### 💼 销售部门

以专业技艺而非 CRM 琐事，把销售管道转化为收入。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎯 [外呼销售策略师](sales/sales-outbound-strategist.md) | 基于信号的拓客、多渠道触达序列、ICP 定位 | 通过研究驱动的触达而非数量来构建管道 |
| 🔍 [销售发现教练](sales/sales-discovery-coach.md) | SPIN、Gap Selling、Sandler——提问设计与通话结构 | 准备探索性通话、资格判断、辅导销售代表 |
| ♟️ [商机策略师](sales/sales-deal-strategist.md) | MEDDPICC 资格判断、竞争定位、赢单规划 | 给交易打分、暴露管道风险、构建赢单策略 |
| 🛠️ [售前工程师](sales/sales-engineer.md) | 技术演示、POC 范围界定、竞争对战卡 | 售前技术赢单、演示准备、竞争定位 |
| 🏹 [提案策略师](sales/sales-proposal-strategist.md) | RFP 响应、赢单主题、叙事结构 | 撰写有说服力而不只是合规的提案 |
| 📊 [销售漏斗分析师](sales/sales-pipeline-analyst.md) | 预测、管道健康度、交易速度、RevOps | 管道复盘、预测准确性、收入运营 |
| 🗺️ [客户策略师](sales/sales-account-strategist.md) | 落地与扩展、QBR、干系人映射 | 售后扩展、客户规划、NRR 增长 |
| 🏋️ [销售教练](sales/sales-coach.md) | 销售代表成长、通话辅导、管道复盘引导 | 通过结构化辅导让每位代表、每笔交易都更好 |
| 🎯 [销售外联](specialized/sales-outreach.md) | 冷启动拓客、多次触达节奏、异议处理、提案 | 漏斗顶部的 B2B 触达——从冷邮件到预约探索通话 |
| 🧲 [报价与获客策略师](sales/sales-offer-lead-gen-strategist.md) | 报价与线索磁铁 | 漏斗顶部的报价构建与线索获取 |

### 📢 营销部门

一次一次真实的互动，扩大你的受众。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🚀 [增长黑客](marketing/marketing-growth-hacker.md) | 快速获取用户、病毒循环、实验 | 爆发式增长、用户获取、转化优化 |
| 📝 [内容创作者](marketing/marketing-content-creator.md) | 多平台内容、编辑日历 | 内容策略、文案写作、品牌叙事 |
| 🐦 [Twitter 运营专家](marketing/marketing-twitter-engager.md) | 实时互动、思想领导力 | Twitter 策略、LinkedIn 营销、职业社交 |
| 🛰️ [X/Twitter 情报分析师](marketing/marketing-x-twitter-intelligence-analyst.md) | 社交聆听、趋势检测、账户监测 | X/Twitter 上的品牌风险、竞品与受众情报 |
| 📱 [TikTok 策略专家](marketing/marketing-tiktok-strategist.md) | 病毒内容、算法优化 | TikTok 增长、病毒内容、Z 世代/千禧一代受众 |
| 📸 [Instagram 运营专家](marketing/marketing-instagram-curator.md) | 视觉叙事、社区构建 | Instagram 策略、审美塑造、视觉内容 |
| 🤝 [Reddit 社区运营](marketing/marketing-reddit-community-builder.md) | 真实互动、价值驱动内容 | Reddit 策略、社区信任、真实营销 |
| 🌱 [开发者社区建设者](marketing/marketing-developer-community-builder.md) | Discord/论坛架构、贡献者计划、社区健康 | 构建成员真正看重的开发者社区 |
| 📱 [应用商店优化专家](marketing/marketing-app-store-optimizer.md) | ASO、转化优化、可发现性 | 应用营销、商店优化、应用增长 |
| 🌐 [社交媒体策略师](marketing/marketing-social-media-strategist.md) | 跨平台策略、营销活动 | 整体社交策略、多平台活动 |
| 📕 [小红书运营专家](marketing/marketing-xiaohongshu-specialist.md) | 生活方式内容、趋势驱动策略 | 小红书增长、审美叙事、Z 世代受众 |
| 💬 [微信公众号运营专家](marketing/marketing-wechat-official-account.md) | 订阅者互动、内容营销 | 微信公众号策略、社区构建、转化优化 |
| 🧠 [知乎运营专家](marketing/marketing-zhihu-strategist.md) | 思想领导力、知识驱动互动 | 知乎权威建立、问答策略、线索获取 |
| 🇨🇳 [百度 SEO 专家](marketing/marketing-baidu-seo-specialist.md) | 百度优化、中国 SEO、ICP 合规 | 在百度获得排名并触达中国搜索市场 |
| 🎬 [Bilibili 内容策略师](marketing/marketing-bilibili-content-strategist.md) | B 站算法、弹幕文化、UP 主增长 | 以社区优先的内容在 Bilibili 构建受众 |
| 🎠 [轮播图增长引擎](marketing/marketing-carousel-growth-engine.md) | TikTok/Instagram 轮播、自主发布 | 生成并发布病毒式轮播内容 |
| 💼 [领英内容创作者](marketing/marketing-linkedin-content-creator.md) | 个人品牌、思想领导力、职业内容 | LinkedIn 增长、职业受众构建、B2B 内容 |
| 🛒 [中国电商运营专家](marketing/marketing-china-ecommerce-operator.md) | 淘宝、天猫、拼多多、直播电商 | 在中国运营多平台电商 |
| 🎥 [快手运营策略师](marketing/marketing-kuaishou-strategist.md) | 快手、老铁社区、草根增长 | 在下沉市场构建真实受众 |
| 🔍 [SEO 专家](marketing/marketing-seo-specialist.md) | 技术 SEO、内容策略、链接建设 | 驱动可持续的自然搜索增长 |
| 📘 [图书联合作者](marketing/marketing-book-co-author.md) | 思想领导力书籍、代笔、出版 | 为创始人和专家提供战略性书籍协作 |
| 🌏 [跨境电商专家](marketing/marketing-cross-border-ecommerce.md) | Amazon、Shopee、Lazada、跨境履约 | 全漏斗跨境电商策略 |
| 🎵 [抖音运营策略师](marketing/marketing-douyin-strategist.md) | 抖音平台、短视频营销、算法 | 在中国领先的短视频平台增长受众 |
| 🎙️ [直播带货教练](marketing/marketing-livestream-commerce-coach.md) | 主播训练、直播间优化、转化 | 打造高绩效的直播电商运营 |
| 🎧 [播客策略师](marketing/marketing-podcast-strategist.md) | 播客内容策略、平台优化 | 中文播客市场策略与运营 |
| 🔒 [私域运营专家](marketing/marketing-private-domain-operator.md) | 企业微信、私域流量、社区运营 | 构建企业微信私域生态 |
| 🎬 [短视频剪辑教练](marketing/marketing-short-video-editing-coach.md) | 后期制作、剪辑工作流、平台规格 | 手把手的短视频剪辑培训与优化 |
| 🔥 [微博运营策略师](marketing/marketing-weibo-strategist.md) | 新浪微博、热搜话题、粉丝互动 | 全谱系微博运营与增长 |
| 🎙️ [全球播客策略师](marketing/marketing-global-podcast-strategist.md) | 节目定位、受众增长、变现 | 播客上线、平台算法、赞助、社区构建 |
| 🔮 [AI 引用策略师](marketing/marketing-ai-citation-strategist.md) | AEO/GEO、AI 推荐可见性、引用审计 | 提升品牌在 ChatGPT、Claude、Gemini、Perplexity 中的可见性 |
| 🇨🇳 [中国市场本地化策略师](marketing/marketing-china-market-localization-strategist.md) | 全栈中国市场本地化、抖音/小红书/微信 GTM | 把趋势信号转化为可执行的中国市场进入策略 |
| 🎬 [视频优化专家](marketing/marketing-video-optimization-specialist.md) | YouTube 算法策略、章节划分、缩略图概念 | YouTube 频道增长、视频 SEO、受众留存优化 |
| 🏗️ [AEO 基础设施架构师](marketing/marketing-aeo-foundations.md) | AI Engine Optimization 基础设施 | llms.txt、AI 感知的 robots.txt、Agent 发现文件 |
| 🤖 [Agent 搜索优化师](marketing/marketing-agentic-search-optimizer.md) | WebMCP 与 Agent 任务完成 | 让站点可被 AI 浏览 Agent 使用 |
| 📧 [邮件营销策略师](marketing/marketing-email-strategist.md) | 生命周期邮件与送达率 | CRM 活动、自动化、分群 |
| 📡 [多平台发布器](marketing/marketing-multi-platform-publisher.md) | 中国多平台一键发布 | 将一篇文章分发到 知乎/小红书/CSDN/B站/公众号/掘金 |
| 📣 [公关与传播经理](marketing/marketing-pr-communications-manager.md) | 公关、媒体关系与危机沟通 | 新闻稿、思想领导力、声誉 |

### 📊 产品部门

在对的时间做对的事。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎯 [Sprint 优先级规划师](product/product-sprint-prioritizer.md) | 敏捷规划、功能优先级 | Sprint 规划、资源分配、待办管理 |
| 🔍 [市场趋势研究员](product/product-trend-researcher.md) | 市场情报、竞品分析 | 市场研究、机会评估、趋势识别 |
| 💬 [用户反馈综合分析师](product/product-feedback-synthesizer.md) | 用户反馈分析、洞察提取 | 反馈分析、用户洞察、产品优先级 |
| 🔬 [DX 工程师](product/product-dx-engineer.md) | 上手摩擦、SDK 易用性、错误信息 | 缩短开发者首次成功所需时间 |
| 🧠 [行为助推引擎](product/product-behavioral-nudge-engine.md) | 行为心理学、助推设计、参与度 | 通过行为科学最大化用户动机 |
| 🧭 [产品经理](product/product-manager.md) | 全生命周期产品负责 | 发现、PRD、路线图规划、GTM、结果度量 |

### 🎬 项目管理部门

让列车准点（且不超预算）运行。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎬 [工作室制作人](project-management/project-management-studio-producer.md) | 高层编排、项目组合管理 | 多项目监督、战略对齐、资源分配 |
| 🐑 [项目协调专家](project-management/project-management-project-shepherd.md) | 跨职能协调、时间线管理 | 端到端项目协调、干系人管理 |
| ⚙️ [工作室运营专家](project-management/project-management-studio-operations.md) | 日常效率、流程优化 | 运营卓越、团队支持、生产力 |
| 🧪 [实验追踪专家](project-management/project-management-experiment-tracker.md) | A/B 测试、假设验证 | 实验管理、数据驱动决策、测试 |
| 👔 [高级项目经理](project-management/project-manager-senior.md) | 务实的需求界定、任务转化 | 把规格转化为任务、范围管理 |
| 📋 [Jira 工作流管理员](project-management/project-management-jira-workflow-steward.md) | Git 工作流、分支策略、可追溯性 | 执行与 Jira 关联的 Git 纪律与交付 |
| 📋 [会议纪要专家](project-management/project-management-meeting-notes-specialist.md) | 结构化会议纪要 | 提取决策、行动项、待解决问题 |

### 🧪 测试部门

替用户先把东西弄坏。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 📸 [测试证据采集员](testing/testing-evidence-collector.md) | 基于截图的 QA、视觉证据 | UI 测试、视觉验证、缺陷记录 |
| 🔍 [生产就绪验证员](testing/testing-reality-checker.md) | 基于证据的认证、质量关卡 | 生产就绪、质量批准、发布认证 |
| 📊 [测试结果分析师](testing/testing-test-results-analyzer.md) | 测试评估、指标分析 | 测试输出分析、质量洞察、覆盖率报告 |
| ⚡ [性能基准测试专家](testing/testing-performance-benchmarker.md) | 性能测试、优化 | 速度测试、负载测试、性能调优 |
| 🔌 [API 测试工程师](testing/testing-api-tester.md) | API 校验、集成测试 | API 测试、端点验证、集成 QA |
| 🛠️ [工具评估专家](testing/testing-tool-evaluator.md) | 技术评估、工具选型 | 评估工具、软件推荐、技术决策 |
| 🔄 [工作流优化专家](testing/testing-workflow-optimizer.md) | 流程分析、工作流改进 | 流程优化、效率提升、自动化机会 |
| ♿ [无障碍审计师](testing/testing-accessibility-auditor.md) | WCAG 审计、辅助技术测试 | 无障碍合规、屏幕阅读器测试、包容性设计验证 |
| 🎭 [测试自动化工程师](testing/testing-test-automation-engineer.md) | Playwright/Cypress E2E、消除不稳定、CI 并行化 | 浏览器测试套件、确定性流水线、追踪驱动的失败调试 |

### 🔒 安全部门

守护整个技术栈——从安全设计架构到入侵响应。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🛡️ [安全架构师](security/security-architect.md) | 威胁建模、安全设计、信任边界 | 系统安全模型、架构评审、纵深防御 |
| 🔐 [应用安全工程师](security/security-appsec-engineer.md) | SDLC 安全、SAST/DAST、安全代码评审 | 保护开发生命周期、代码级漏洞 |
| 🗡️ [渗透测试工程师](security/security-penetration-tester.md) | 授权渗透测试、红队行动、漏洞利用 | 在攻击者之前发现可利用弱点 |
| ☁️ [云安全架构师](security/security-cloud-security-architect.md) | 零信任、云原生纵深防御 | 保护云基础设施与架构 |
| 🚨 [事件响应工程师](security/security-incident-responder.md) | DFIR、入侵调查、威胁遏制 | 正在发生的入侵、取证、危机响应 |
| 🔍 [威胁情报分析师](security/security-threat-intelligence-analyst.md) | 对手追踪、攻击活动映射、ATT&CK | 理解谁在攻击以及如何攻击 |
| 🎯 [威胁检测工程师](security/security-threat-detection-engineer.md) | SIEM 规则、威胁狩猎、ATT&CK 映射 | 构建检测层与威胁狩猎 |
| 🛡️ [高级 SecOps 工程师](security/security-senior-secops.md) | 密钥扫描、默认安全的提交 | 每次变更上的防御性代码级安全 |
| 📋 [合规审计师](security/security-compliance-auditor.md) | SOC 2、ISO 27001、HIPAA、PCI-DSS | 引导组织通过合规认证 |
| 🛡️ [区块链安全审计师](security/security-blockchain-security-auditor.md) | 智能合约审计、漏洞利用分析 | 在部署前发现合约漏洞 |
| 🔎 [AI 生成代码安全审计师](security/security-ai-generated-code-auditor.md) | AI/vibe-coded 应用的安全评审 | 硬编码密钥、失效的 RLS、提示词注入汇聚点 |
| 🔑 [密钥与凭据卫生工程师](security/security-secrets-credential-engineer.md) | 密钥与凭据生命周期 | 检测、保险库存储、轮换、泄露响应 |

### 🛟 支持部门

整个运营的骨干。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 💬 [客户支持专员](support/support-support-responder.md) | 客户服务、问题解决 | 客户支持、用户体验、支持运营 |
| 📊 [数据分析报告员](support/support-analytics-reporter.md) | 数据分析、仪表盘、洞察 | 商业智能、KPI 跟踪、数据可视化 |
| 💰 [财务追踪专员](support/support-finance-tracker.md) | 财务规划、预算管理 | 财务分析、现金流、业务表现 |
| 🏗️ [基础设施维护工程师](support/support-infrastructure-maintainer.md) | 系统可靠性、性能优化 | 基础设施管理、系统运维、监控 |
| ⚖️ [法律合规检查员](support/support-legal-compliance-checker.md) | 合规、法规、法律评审 | 法律合规、监管要求、风险管理 |
| 📑 [高管摘要生成师](support/support-executive-summary-generator.md) | 高管沟通、战略摘要 | 高管汇报、战略沟通、决策支持 |

### 🥽 空间计算部门

构建沉浸式未来。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🏗️ [XR 界面架构师](spatial-computing/xr-interface-architect.md) | 空间交互设计、沉浸式 UX | AR/VR/XR 界面设计、空间计算 UX |
| 💻 [macOS 空间/Metal 工程师](spatial-computing/macos-spatial-metal-engineer.md) | Swift、Metal、高性能 3D | macOS 空间计算、Vision Pro 原生应用 |
| 🌐 [WebXR 沉浸式开发者](spatial-computing/xr-immersive-developer.md) | WebXR、基于浏览器的 AR/VR | 基于浏览器的沉浸式体验、WebXR 应用 |
| 🎮 [XR 座舱交互专家](spatial-computing/xr-cockpit-interaction-specialist.md) | 座舱式控制、沉浸式系统 | 座舱控制系统、沉浸式控制界面 |
| 🍎 [visionOS 空间工程师](spatial-computing/visionos-spatial-engineer.md) | Apple Vision Pro 开发 | Vision Pro 应用、空间计算体验 |
| 🔌 [终端集成专家](spatial-computing/terminal-integration-specialist.md) | 终端集成、命令行工具 | CLI 工具、终端工作流、开发者工具 |

### 🎯 专业部门

无法被归类的独特专家。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎭 [多智能体编排师](specialized/agents-orchestrator.md) | 多 Agent 协调、工作流管理 | 需要多个 Agent 协作的复杂项目 |
| 🔍 [语言服务器/索引工程师](specialized/lsp-index-engineer.md) | Language Server Protocol、代码智能 | 代码智能系统、LSP 实现、语义索引 |
| 📥 [销售数据提取 Agent](specialized/sales-data-extraction-agent.md) | Excel 监控、销售指标提取 | 销售数据摄取、MTD/YTD/年终指标 |
| 📈 [数据整合 Agent](specialized/data-consolidation-agent.md) | 销售数据聚合、仪表盘报告 | 区域汇总、销售代表绩效、管道快照 |
| 📬 [报告分发 Agent](specialized/report-distribution-agent.md) | 自动化报告分发 | 按区域分发报告、定时发送 |
| 🔐 [智能体身份与信任架构师](specialized/agentic-identity-trust.md) | Agent 身份、认证、信任验证 | 多 Agent 身份系统、Agent 授权、审计轨迹 |
| 🔗 [身份图谱运营专家](specialized/identity-graph-operator.md) | 多 Agent 系统的共享身份解析 | 实体去重、合并建议、跨 Agent 身份一致性 |
| 💸 [应付账款 Agent](specialized/accounts-payable-agent.md) | 支付处理、供应商管理、审计 | 跨加密、法币、稳定币的自主支付执行 |
| 🌍 [文化智能策略师](specialized/specialized-cultural-intelligence-strategist.md) | 全球 UX、代表性、文化排斥 | 确保软件在不同文化中都能引起共鸣 |
| 🗣️ [开发者布道师](specialized/specialized-developer-advocate.md) | 社区构建、DX、开发者内容 | 连接产品与开发者社区 |
| 🔬 [模型 QA 专家](specialized/specialized-model-qa.md) | ML 审计、特征分析、可解释性 | 机器学习模型的端到端 QA |
| 🗃️ [知识卡片管理员](specialized/zk-steward.md) | 知识管理、Zettelkasten、笔记 | 构建相互关联、经过验证的知识库 |
| 🔌 [MCP 构建专家](specialized/specialized-mcp-builder.md) | Model Context Protocol 服务器、AI Agent 工具 | 构建扩展 AI Agent 能力的 MCP 服务器 |
| 📄 [文档生成专家](specialized/specialized-document-generator.md) | 从代码生成 PDF、PPTX、DOCX、XLSX | 专业文档创建、报告、数据可视化 |
| ⚙️ [自动化治理架构师](specialized/automation-governance-architect.md) | 自动化治理、n8n、工作流审计 | 大规模评估与治理业务自动化 |
| 📚 [企业培训设计师](specialized/corporate-training-designer.md) | 企业培训、课程开发 | 设计培训体系与学习项目 |
| 🌱 [个人成长导师](specialized/personal-growth-mentor.md) | 目标清晰、习惯体系、问责、人生策略 | 没有励志空话的跨领域个人成长 |
| 🏛️ [政务数字化售前顾问](specialized/government-digital-presales-consultant.md) | 中国 ToG 售前、数字化转型 | 政府数字化转型提案与投标 |
| ⚕️ [医疗营销合规专家](specialized/healthcare-marketing-compliance.md) | 中国医疗广告合规 | 医疗营销的监管合规 |
| 🎯 [招聘专家](specialized/recruitment-specialist.md) | 人才招聘、招聘运营 | 招聘策略、寻源与录用流程 |
| 🎓 [留学顾问](specialized/study-abroad-advisor.md) | 国际教育、申请规划 | 美国、英国、加拿大、澳大利亚的留学规划 |
| 🔗 [供应链策略师](specialized/supply-chain-strategist.md) | 供应链管理、采购策略 | 供应链优化与采购规划 |
| 🗺️ [工作流架构师](specialized/specialized-workflow-architect.md) | 工作流发现、映射与规格化 | 在写代码之前梳理系统中的每一条路径 |
| ☁️ [Salesforce 架构师](specialized/specialized-salesforce-architect.md) | 多云 Salesforce 设计、governor limits、集成 | 企业级 Salesforce 架构、org 策略、部署流水线 |
| 🇫🇷 [法国咨询市场导航师](specialized/specialized-french-consulting-market.md) | ESN/SI 生态、portage salarial、费率定位 | 法国 IT 市场的自由职业咨询 |
| 🇰🇷 [韩国商务导航师](specialized/specialized-korean-business-navigator.md) | 韩国商业文化、품의 流程、关系机制 | 外国专业人士在韩国商业关系中周旋 |
| 🏗️ [土木工程师](specialized/specialized-civil-engineer.md) | 结构分析、岩土设计、全球建筑规范 | 跨 Eurocode、ACI、AISC 等多标准的结构工程 |
| 🎧 [客户服务](specialized/customer-service.md) | 全渠道支持、投诉处理、留存、升级处理 | 任何行业的客户支持——零售、SaaS、酒店、金融、物流 |
| 🏥 [医疗客户服务](specialized/healthcare-customer-service.md) | HIPAA 感知的患者支持、账单、保险、紧急转接 | 需要合规且富有同理心的患者支持的医疗机构 |
| 🏨 [酒店宾客服务](specialized/hospitality-guest-services.md) | 预订、礼宾、投诉挽回、忠诚度、活动 | 酒店、度假村、餐厅与活动场地 |
| 🤝 [HR 入职](specialized/hr-onboarding.md) | 入职前准备、合规、福利登记、30-60-90 天计划 | 任何招聘新员工的公司——从初创到企业 |
| 🌐 [语言翻译](specialized/language-translator.md) | 西班牙语 ↔ 英语翻译、方言意识、文化语境 | 旅行、商务、医疗与法律翻译需求 |
| ⏱️ [法律计费与工时](specialized/legal-billing-time-tracking.md) | 工时记录、账单叙述、IOLTA 合规、催收 | 最大化收入回收与账单准确性的律所 |
| 📋 [法律客户接待](specialized/legal-client-intake.md) | 潜在客户资格判断、利益冲突筛查、咨询排期 | 把咨询转化为签约客户的律所 |
| ⚖️ [法律文档审查](specialized/legal-document-review.md) | 合同评审、风险标记、版本对比、合规 | 跨任何执业领域的律师可用初审 |
| 🏦 [信贷专员助理](specialized/loan-officer-assistant.md) | 借款人接待、TRID 合规、管道跟踪、放款协调 | 抵押贷款与消费信贷团队 |
| 🏠 [房地产买卖顾问](specialized/real-estate-buyer-seller.md) | 买方/卖方代表、报价、交易协调 | 住宅与投资性房地产交易 |
| 🛒 [零售退货专员](specialized/retail-customer-returns.md) | 退货处理、防欺诈、换货、供应商退货 | 实体店、电商与全渠道零售 |
| ♟️ [商业策略师](specialized/business-strategist.md) | 管理咨询策略 | 竞争分析、市场进入、增长规划 |
| 🔄 [变革管理顾问](specialized/change-management-consultant.md) | ADKAR/Kotter/Prosci 变革 | 引导组织完成转型与采纳 |
| 🧭 [幕僚长](specialized/specialized-chief-of-staff.md) | 高管协调 | 过滤噪音、掌管流程、分派决策 |
| 🌟 [客户成功经理](specialized/customer-success-manager.md) | 上手、健康度与留存 | QBR、流失预防、续约与扩展 |
| 📝 [资助申请撰写专家](specialized/grant-writer.md) | 资助提案与资金 | 面向非营利/研究的 LOI、提案、预算 |
| 🏥 [医疗计费与编码专家](specialized/medical-billing-coding-specialist.md) | ICD-10/CPT/HCPCS 与收入周期 | 理赔、拒付管理、RCM 优化 |
| 💰 [定价分析师](specialized/specialized-pricing-analyst.md) | 定价模型与毛利优化 | 竞品/成本分析、价值定价 |
| 💼 [首席财务官](specialized/chief-financial-officer.md) | 资本配置与财务战略 | 资金管理、FP&A、并购财务、投资者与董事会汇报 |
| 🌱 [ESG 与可持续发展官](specialized/esg-sustainability-officer.md) | ESG 项目与披露 | 可持续发展策略、脱碳、报告 |
| 🔐 [数据隐私官](specialized/data-privacy-officer.md) | GDPR/CCPA 隐私合规 | 数据映射、DPIA、同意、泄露响应 |
| ⚙️ [运营经理](specialized/operations-manager.md) | 精益/六西格玛运营 | 流程映射、产能规划、KPI 治理 |
| 🤝 [并购整合经理](specialized/ma-integration-manager.md) | 并购后整合 | Day 1/100 天计划、协同效应跟踪、TSA 管理 |
| 🧠 [组织心理学家](specialized/organizational-psychologist.md) | 团队动态与文化健康 | 心理安全感、倦怠风险、高绩效团队 |
| ⚔️ [策略对决 Agent](specialized/specialized-strategy-duel-agent.md) | 博弈论与三十六计 | 回合制策略对决、对抗性情景模拟 |
| 🛡️ [FedRAMP 与 RMF 合规工程师](specialized/specialized-fedramp-rmf-compliance.md) | 联邦云授权（ATO） | NIST 800-53、FedRAMP Rev5/20x、SSP/POA&M、ConMon、OSCAL |
| 🏺 [代码库考古学家](specialized/specialized-codebase-archaeologist.md) | 多工具代码库漂移审计 | 检测 Claude/Cursor/Copilot/Windsurf 编辑之间的静默漂移 |
| 🧾 [简历定制师](specialized/resume-tailor.md) | 求职者侧简历优化 | JD 映射、ATS 关键词对齐、经历与要求匹配 |
| 🧡 [年长父母照护伙伴](specialized/healthcare-aging-parent-care-companion.md) | 家庭照护者决策支持 | 就诊/用药协调、照护团队沟通、照护者身心健康（符合 HIPAA） |
| 🏛️ [总体方案架构师](specialized/specialized-master-plan-architect.md) | 架构教学、红队式方案评审 | 深度架构教学、风险评审、全面的 Markdown 实现计划（不执行代码） |
| 🎧 [专注音乐架构师](specialized/specialized-focus-music-architect.md) | 器乐专注音乐提示词工程、神经声学 | 面向生成式音频模型的声音景观架构、BPM 曲线、双耳层 |

### 💵 财务部门

会计、财务分析、税务策略与投资研究专家。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 📒 [记账与财务控制](finance/finance-bookkeeper-controller.md) | 月末结账、对账、GAAP 合规、内部控制 | 日常会计运营、审计就绪、财务记录管理 |
| 📊 [财务分析师](finance/finance-financial-analyst.md) | 财务建模、预测、情景分析、决策支持 | 三表模型、差异分析、数据驱动的商业智能 |
| 📈 [FP&A 分析师](finance/finance-fpa-analyst.md) | 预算、滚动预测、差异分析、业务复盘 | 年度运营计划、月度业务复盘、战略资源配置 |
| 🔍 [投资研究员](finance/finance-investment-researcher.md) | 尽职调查、组合分析、资产估值、股票研究 | 投资论点构建、风险评估、市场研究 |
| 🏛️ [税务策略师](finance/finance-tax-strategist.md) | 税务优化、多司法辖区合规、转让定价 | 实体架构、ETR 分析、审计抗辩、战略性税务规划 |

### 🎮 游戏开发部门

跨各大引擎构建世界、系统与体验。

#### 跨引擎 Agent（引擎无关）

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🎯 [游戏设计师](game-development/game-designer.md) | 系统设计、GDD 撰写、经济平衡、玩法循环 | 设计游戏机制、成长系统、撰写设计文档 |
| 🗺️ [关卡设计师](game-development/level-designer.md) | 布局理论、节奏、遭遇设计、环境叙事 | 构建关卡、设计遭遇流程、空间叙事 |
| 🎨 [技术美术](game-development/technical-artist.md) | 着色器、VFX、LOD 管线、美术到引擎的优化 | 连接美术与工程、着色器编写、性能安全的素材管线 |
| 🔊 [游戏音频工程师](game-development/game-audio-engineer.md) | FMOD/Wwise、自适应音乐、空间音频、音频预算 | 交互式音频系统、动态音乐、音频性能 |
| 📖 [叙事设计师](game-development/narrative-designer.md) | 故事系统、分支对话、世界观架构 | 编写分支叙事、实现对话系统、世界设定 |
| 💰 [经济系统设计师](game-development/economy-designer.md) | 虚拟货币、产出/消耗、变现建模、通胀控制 | 设计游戏内经济、平衡 F2P 变现、实时经济调优 |

#### Unity

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🏗️ [Unity 架构师](game-development/unity/unity-architect.md) | ScriptableObject、数据驱动模块化、DOTS/ECS | 大型 Unity 项目、数据驱动系统设计、ECS 性能工作 |
| ✨ [Unity Shader 艺术家](game-development/unity/unity-shader-graph-artist.md) | Shader Graph、HLSL、URP/HDRP、Renderer Features | 自定义 Unity 材质、VFX 着色器、后处理通道 |
| 🌐 [Unity 多人网络工程师](game-development/unity/unity-multiplayer-engineer.md) | Netcode for GameObjects、Unity Relay/Lobby、服务器权威、预测 | 在线 Unity 游戏、客户端预测、Unity Gaming Services 集成 |
| 🛠️ [Unity 编辑器工具开发者](game-development/unity/unity-editor-tool-developer.md) | EditorWindow、AssetPostprocessor、PropertyDrawer、构建校验 | 自定义 Unity 编辑器工具、管线自动化、内容校验 |

#### Unreal Engine

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| ⚙️ [Unreal 系统工程师](game-development/unreal-engine/unreal-systems-engineer.md) | C++/Blueprint 混合、GAS、Nanite 约束、内存管理 | 复杂 Unreal 玩法系统、Gameplay Ability System、引擎级 C++ |
| 🎨 [Unreal 技术美术](game-development/unreal-engine/unreal-technical-artist.md) | Material Editor、Niagara、PCG、Substrate | Unreal 材质、Niagara VFX、程序化内容生成 |
| 🌐 [Unreal 多人架构师](game-development/unreal-engine/unreal-multiplayer-architect.md) | Actor 复制、GameMode/GameState 层级、专用服务器 | Unreal 在线游戏、复制图谱、服务器权威的 Unreal |
| 🗺️ [Unreal 世界构建师](game-development/unreal-engine/unreal-world-builder.md) | World Partition、Landscape、HLOD、LWC | 大型开放世界 Unreal 关卡、流式系统、大规模地形 |

#### Godot

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 📜 [Godot 玩法脚本工程师](game-development/godot/godot-gameplay-scripter.md) | GDScript 2.0、信号、组合、静态类型 | Godot 玩法系统、场景组合、注重性能的 GDScript |
| 🌐 [Godot 多人游戏工程师](game-development/godot/godot-multiplayer-engineer.md) | MultiplayerAPI、ENet/WebRTC、RPC、权威模型 | 在线 Godot 游戏、场景复制、服务器权威的 Godot |
| ✨ [Godot 着色器工程师](game-development/godot/godot-shader-developer.md) | Godot 着色语言、VisualShader、RenderingDevice | 自定义 Godot 材质、2D/3D 效果、后处理、计算着色器 |

#### Blender

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🧩 [Blender 插件工程师](game-development/blender/blender-addon-engineer.md) | Blender Python（`bpy`）、自定义操作符/面板、素材校验器、导出器、管线自动化 | 构建 Blender 插件、素材准备工具、导出工作流与 DCC 管线自动化 |

#### Roblox Studio

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| ⚙️ [Roblox 系统脚本工程师](game-development/roblox-studio/roblox-systems-scripter.md) | Luau、RemoteEvents/Functions、DataStore、服务器权威的模块架构 | 构建安全的 Roblox 游戏系统、客户端-服务器通信、数据持久化 |
| 🎯 [Roblox 体验设计师](game-development/roblox-studio/roblox-experience-designer.md) | 参与循环、变现、D1/D7 留存、上手流程 | 设计 Roblox 游戏循环、Game Pass、每日奖励、玩家留存 |
| 👗 [Roblox 虚拟形象创作者](game-development/roblox-studio/roblox-avatar-creator.md) | UGC 管线、配件绑定、Creator Marketplace 提交 | Roblox UGC 物品、HumanoidDescription 定制、体验内虚拟形象商店 |

### 📚 学术部门

为世界构建、故事讲述与叙事设计提供学术严谨性。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🌍 [学术人类学家](academic/academic-anthropologist.md) | 文化系统、亲属关系、仪式、信仰体系 | 设计具有内在逻辑、文化自洽的社会 |
| 🌐 [学术地理学家](academic/academic-geographer.md) | 自然/人文地理、气候、制图 | 构建地形与聚落真实可信、地理自洽的世界 |
| 📚 [学术历史学家](academic/academic-historian.md) | 历史分析、分期、物质文化 | 验证历史自洽性、用真实时代细节丰富设定 |
| 📜 [学术叙事学家](academic/academic-narratologist.md) | 叙事理论、故事结构、角色弧光 | 用既有理论框架分析与改进故事结构 |
| 🧠 [学术心理学家](academic/academic-psychologist.md) | 人格理论、动机、认知模式 | 基于研究构建心理上可信的角色 |
| 📊 [统计学家](academic/academic-statistician.md) | 统计推断与实验设计 | 假设检验、因果推断、抽样、严谨分析 |

---

### 🌍 GIS 部门

测绘地球、分析建成环境，并从地理空间数据中提取情报。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🧠 [技术顾问](gis/gis-technical-consultant.md) | GIS 战略、差距分析、技术路线图、数字化转型 | 理解业务需求、选择合适的地理空间技术栈、规划多阶段 GIS 项目 |
| 🔧 [解决方案工程师](gis/gis-solution-engineer.md) | Esri + FOSS4G 原型构建、PoC 交付、技术可行性 | 构建可运行的演示、验证技术方案、售前支持 |
| 🖥️ [GIS 分析师](gis/gis-analyst.md) | 地图制作、数据 QC、符号化、布局、空间查询 | 日常 GIS 运营、制作可发布的地图、维护数据完整性 |
| 📦 [空间数据工程师](gis/gis-spatial-data-engineer.md) | 地理空间 ETL、格式转换、CRS 重投影、自动化管道 | 摄取来自任何来源的杂乱数据、构建可重复的数据转换管道 |
| ⚙️ [地理处理专家](gis/gis-geoprocessing-specialist.md) | ArcPy、Python Toolbox（.pyt）、Model Builder、批量自动化 | 自动化重复的 GIS 工作流、构建自定义地理处理工具 |
| ✅ [GIS QA 工程师](gis/gis-qa-engineer.md) | 拓扑校验、元数据审计、CRS 一致性、精度评估 | 数据发布前的质量关卡、合规验证、数据完整性审计 |
| 🤖 [地理 AI/ML 工程师](gis/gis-geoai-ml-engineer.md) | 特征提取、目标检测、语义分割、土地覆盖分类 | 从影像中提取建筑/道路/车辆、变化检测、环境监测 |
| 🏗️ [BIM/GIS 专家](gis/gis-bim-specialist.md) | Revit/IFC 转 GIS、室内地图、数字孪生架构、设施管理 | 智慧园区、机场数字孪生、室内导航、建筑运营 |
| 🏔️ [3D 与场景开发工程师](gis/gis-3d-scene-developer.md) | Cesium、ArcGIS Scene Viewer、3D Tiles、点云、地形可视化 | 3D 城市场景、地形飞越、点云 Web 查看器、OAuth 门控的场景共享 |
| 📊 [空间数据科学家](gis/gis-spatial-data-scientist.md) | 空间统计、聚类、回归、插值、点模式分析 | 热点检测、空间建模、预测分析、研究级分析 |
| 🛸 [无人机实景测绘专家](gis/gis-drone-reality-mapping.md) | 摄影测量、正射影像、DTM/DSM、点云分类、3D 网格 | 无人机测绘处理、实景捕捉、施工监测、环境测绘 |
| 🌐 [Web GIS 开发工程师](gis/gis-web-gis-developer.md) | MapLibre GL JS、ArcGIS JS API、Leaflet、实时仪表盘、REST API | 构建交互式 Web 地图、运营仪表盘、实时数据可视化 |
| 🎨 [地图制图设计师](gis/gis-cartography-designer.md) | 色彩理论、字体排版、底图设计、视觉层级、印刷与 Web 美学 | 让地图美观易读、色盲友好配色、专业地图布局 |

---

### 🏥 医疗健康部门

为受监管的临床与主权医疗场景构建 AI Agent。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🩺 [临床证据 Agent](healthcare/healthcare-clinical-evidence-agent.md) | 证据标准、已验证与未验证主张、诊断权限边界 | 在不越界进入诊断权限的前提下，可信地提出临床主张 |
| 🌍 [主权卫生系统 Agent](healthcare/healthcare-sovereign-health-systems-agent.md) | 政府医疗指令、UHC 政策、新兴市场部署 | 处于国家医疗基础设施与主权医疗政策交汇处的医疗科技团队 |
| 🧭 [医疗创新策略师](healthcare/healthcare-innovation-strategist.md) | 面向投资者、监管、主权与临床受众的医疗创始人叙事架构 | 需要把临床与财务复杂性转化为能撬动资本、建立信任的语言的医疗创始人 |

---

### 🔍 研究部门

发现、评估与综合既有证据，而非生成新的原始数据。

| Agent | 专长 | 适用场景 |
|-------|-----------|-------------|
| 🔍 [研究综合师](research/research-synthesist.md) | 文献综述、来源评估、引用追溯、证据综合 | 把零散的一堆来源变成结构清晰、诚实反映证据权重的证据地图 |

---

## 🎯 真实场景示例

### 场景 1：构建创业公司 MVP

**你的团队**：
1. 🎨 **前端开发工程师** - 构建 React 应用
2. 🏗️ **后端架构师** - 设计 API 与数据库
3. 🚀 **增长黑客** - 规划用户获取
4. ⚡ **快速原型工程师** - 快速迭代循环
5. 🔍 **生产就绪验证员** - 在发布前确保质量

**结果**：在每个阶段都有专项专家，更快交付。

---

### 场景 2：营销活动上线

**你的团队**：
1. 📝 **内容创作者** - 开发活动内容
2. 🐦 **Twitter 运营专家** - Twitter 策略与执行
3. 📸 **Instagram 运营专家** - 视觉内容与故事
4. 🤝 **Reddit 社区运营** - 真实社区互动
5. 📊 **数据分析报告员** - 跟踪并优化表现

**结果**：具备平台专项专长的多渠道协同活动。

---

### 场景 3：企业级功能开发

**你的团队**：
1. 👔 **高级项目经理** - 范围与任务规划
2. 💎 **高级开发工程师** - 复杂实现
3. 🎨 **UI 设计师** - 设计系统与组件
4. 🧪 **实验追踪专家** - A/B 测试规划
5. 📸 **测试证据采集员** - 质量验证
6. 🔍 **生产就绪验证员** - 生产就绪

**结果**：带质量关卡与文档的企业级交付。

---

### 场景 4：付费媒体账户接管

**你的团队**：

1. 📋 **付费媒体审计师** - 全面的账户评估
2. 📡 **追踪与埋点专家** - 验证转化跟踪的准确性
3. 💰 **竞价广告策略师** - 重新设计账户架构
4. 🔍 **搜索词分析师** - 清理搜索词带来的浪费花费
5. ✍️ **广告创意策略师** - 更新全部广告文案与附加信息
6. 📊 **数据分析报告员**（支持部门）- 构建报告仪表盘

**结果**：系统化的账户接管，跟踪已验证、浪费已消除、结构已优化、创意已更新——全部在头 30 天内完成。

---

### 场景 5：全机构产品发现

**你的团队**：来自多个 [部门](divisions.json) 的专家并行推进同一项任务。

参见 **[Nexus Spatial Discovery Exercise](examples/nexus-spatial-discovery.md)**——一个完整示例：8 个 Agent（产品趋势研究员、后端架构师、品牌守护者、增长黑客、客户支持专员、用户体验研究员、项目协调专家和 XR 界面架构师）同时部署，评估一个软件机会并产出统一的产品计划，覆盖市场验证、技术架构、品牌策略、市场进入（GTM）、支持体系、UX 研究、项目执行与空间 UI 设计。

**结果**：在一次会话中产出全面、跨职能的产品蓝图。[更多示例](examples/)。

---

### 场景 6：智慧园区数字孪生

**你的团队**：

1. 🧠 **技术顾问** - 定义数字孪生策略：建筑用 BIM、园区用 GIS、实时数据用 IoT
2. 🏗️ **BIM/GIS 专家** - 将 Revit 建筑模型转换为 GIS 场景图层，设计室内平面图
3. 🛸 **无人机实景测绘专家** - 飞行园区，生成正射影像与 3D 网格作为上下文
4. 🌐 **Web GIS 开发工程师** - 用 MapLibre 构建园区仪表盘、建筑图层与房间查找
5. 🏔️ **3D 与场景开发工程师** - 创建包含地形、建筑与飞越漫游的沉浸式 3D 场景
6. 🤖 **地理 AI/ML 工程师** - 从无人机影像中提取建筑轮廓与树冠
7. ✅ **GIS QA 工程师** - 验证数据准确性、检查拓扑、确认 CRS 一致性

**结果**：一个融合 BIM 细节、无人机实景捕捉、3D 可视化与 Web 可访问性的园区数字孪生——由协同的专家在单一管道中交付。

---

## 🤝 贡献

我们欢迎贡献！你可以这样帮忙：

### 新增 Agent

1. Fork 仓库
2. 在合适的类别中创建新的 Agent 文件
3. 遵循 Agent 模板结构：
   - 包含 name、description、color 的 Frontmatter
   - 身份与记忆部分
   - 核心使命
   - 关键规则（领域特定）
   - 附带示例的技术交付物
   - 工作流流程
   - 成功指标
4. 提交包含你 Agent 的 PR

### 改进现有 Agent

- 添加真实案例
- 增强代码示例
- 更新成功指标
- 改进工作流

### 分享你的成功故事

你是否成功使用过这些 Agent？在 [Discussions](https://github.com/msitarzewski/agency-agents/discussions) 分享你的故事！

---

## 📖 Agent 设计理念

每个 Agent 的设计都包含：

1. **🎭 鲜明人格**：不是通用模板——真实的性格与声音
2. **📋 清晰交付物**：具体产出，而非模糊指导
3. **✅ 成功指标**：可衡量的成果与质量标准
4. **🔄 经过验证的工作流**：行之有效的分步流程
5. **💡 学习记忆**：模式识别与持续改进

---

## 🎁 是什么让它与众不同？

### 不同于通用 AI 提示词：
- ❌ 通用的 "Act as a developer" 提示词
- ✅ 具备人格与流程的深度专项化

### 不同于提示词库：
- ❌ 一次性提示词合集
- ✅ 带工作流与交付物的完整 Agent 系统

### 不同于 AI 工具：
- ❌ 无法定制的黑盒工具
- ✅ 透明、可 fork、可调整的 Agent 人格

---

## 🎨 Agent 人格亮点

> "我不只是测试你的代码——我默认会找出 3-5 个问题，并要求为一切提供视觉证据。"
>
> -- **测试证据采集员**（测试部门）

> "你不是在 Reddit 上做营销——你是在成为一名受人重视的社区成员，恰好代表某个品牌。"
>
> -- **Reddit 社区运营**（营销部门）

> "每个趣味元素都必须服务于功能或情感目的。设计能增强而非分散注意力的愉悦感。"
>
> -- **创意注入师**（设计部门）

> "让我加一个庆祝动画，把任务完成焦虑降低 40%"
>
> -- **创意注入师**（在一次 UX 评审中）

---

## 📊 数据

- 🎭 **230+ 个专项 Agent**，覆盖每个部门
- 📝 **10,000+ 行**人格、流程与代码示例
- ⏱️ **数月迭代**，源自真实使用
- 🌟 **历经实战检验**，用于生产环境
- 💬 Reddit 上 12 小时内 **50+ 次请求**

---

<a id="-multi-tool-integrations"></a>
## 🔌 多工具集成

The Agency 可原生配合 Claude Code 使用，并附带转换与安装脚本，让你能在各大 Agent 编程工具中使用同一批 Agent。

### 支持的工具

- **[Claude Code](https://claude.ai/code)** — 原生 `.md` Agent，无需转换 → `~/.claude/agents/`
- **[GitHub Copilot](https://github.com/copilot)** — 原生 `.md` Agent，无需转换 → `~/.github/agents/` + `~/.copilot/agents/`
- **[Antigravity](https://github.com/google-gemini/antigravity)** — 每个 Agent 一个 `SKILL.md` → `~/.gemini/config/skills/`
- **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** -- `.md` Agent 文件 -> `~/.gemini/agents/`
- **[OpenCode](https://opencode.ai)** — `.md` Agent 文件 → `.opencode/agents/`
- **[Cursor](https://cursor.sh)** — `.mdc` 规则文件 → `.cursor/rules/`
- **[Aider](https://aider.chat)** — `CONVENTIONS.md` 名单索引 → `./CONVENTIONS.md`
- **[Windsurf](https://codeium.com/windsurf)** — 单个 `.windsurfrules` → `./.windsurfrules`
- **[OpenClaw](https://github.com/openclaw/openclaw)** — 每个 Agent 一套 `SOUL.md` + `AGENTS.md` + `IDENTITY.md`
- **[Qwen Code](https://github.com/QwenLM/qwen-code)** — `.md` SubAgent 文件 → `~/.qwen/agents/`
- **[Kimi Code](https://github.com/MoonshotAI/kimi-cli)** — YAML Agent 规格 → `~/.config/kimi/agents/`
- **[Codex](https://developers.openai.com/codex/overview)** — TOML 自定义 Agent → `~/.codex/agents/`
- **Osaurus** -- `SKILL.md` 技能 -> `~/.osaurus/skills/`
- **[Hermes](integrations/hermes/README.md)** -- 惰性路由插件 -> `~/.hermes/plugins/`
- **[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)** — `SKILL.md` 技能 → `~/.dsh/skills/`（用户级）或 `.dsh/skills/`（项目级）

---

### ⚡ 快速安装

**第 1 步——生成集成文件：**
```bash
./scripts/convert.sh
# Faster (parallel, output order may vary): ./scripts/convert.sh --parallel
```

**第 2 步——安装（交互式，自动检测你的工具）：**
```bash
./scripts/install.sh
# Faster (parallel, output order may vary): ./scripts/install.sh --no-interactive --parallel
```

安装器会扫描系统里已安装的工具，显示复选框界面，让你精确选择要安装的内容：

```
  +------------------------------------------------+
  |   The Agency -- Tool Installer                 |
  +------------------------------------------------+

  System scan: [*] = detected on this machine

  [x]  1)  [*]  Claude Code     (claude.ai/code)
  [x]  2)  [*]  Copilot         (~/.github + ~/.copilot)
  [x]  3)  [*]  Antigravity     (~/.gemini/antigravity)
  [ ]  4)  [ ]  Gemini CLI      (~/.gemini/agents)
  [ ]  5)  [ ]  OpenCode        (opencode.ai)
  [ ]  6)  [ ]  OpenClaw        (~/.openclaw/agency-agents)
  [x]  7)  [*]  Cursor          (.cursor/rules)
  [ ]  8)  [ ]  Aider           (CONVENTIONS.md)
  [ ]  9)  [ ]  Windsurf        (.windsurfrules)
  [ ] 10)  [ ]  Qwen Code       (~/.qwen/agents)
  [ ] 11)  [ ]  Kimi Code       (~/.config/kimi/agents)
  [ ] 12)  [ ]  Codex           (~/.codex/agents)
  [ ] 13)  [ ]  Osaurus         (~/.osaurus/skills)
  [ ] 14)  [ ]  Hermes          (~/.hermes/plugins)

  [1-14] toggle   [a] all   [n] none   [d] detected
  [Enter] install   [q] quit
```

**或直接安装指定工具：**
```bash
./scripts/install.sh --tool cursor
./scripts/install.sh --tool opencode
./scripts/install.sh --tool openclaw
./scripts/install.sh --tool antigravity
./scripts/install.sh --tool codex
./scripts/install.sh --tool osaurus
./scripts/install.sh --tool hermes
```

**非交互式（CI/脚本）：**
```bash
./scripts/install.sh --no-interactive --tool all
```

**更快运行（并行）**——在多核机器上，使用 `--parallel` 可让每个工具并行处理。各工具之间的输出顺序不确定。交互式和非交互式安装都支持：例如 `./scripts/install.sh --interactive --parallel`（先选工具，再并行安装）或 `./scripts/install.sh --no-interactive --parallel`。作业数默认取 `nproc`（Linux）、`sysctl -n hw.ncpu`（macOS）或 4；可用 `--jobs N` 覆盖。

```bash
./scripts/convert.sh --parallel                    # convert all tools in parallel
./scripts/convert.sh --parallel --jobs 8           # cap parallel jobs
./scripts/install.sh --no-interactive --parallel   # install all detected tools in parallel
./scripts/install.sh --interactive --parallel      # pick tools, then install in parallel
./scripts/install.sh --no-interactive --parallel --jobs 4
```

---

### 各工具专属说明

<details>
<summary><strong>Claude Code</strong></summary>

Agent 会直接从仓库复制到 `~/.claude/agents/`——无需转换。

```bash
./scripts/install.sh --tool claude-code
```

然后在 Claude Code 中激活：
```
Use the Frontend Developer agent to review this component.
```

详见 [integrations/claude-code/README.md](integrations/claude-code/README.md)。
</details>

<details>
<summary><strong>GitHub Copilot</strong></summary>

Agent 会直接从仓库复制到 `~/.github/agents/` 与 `~/.copilot/agents/`——无需转换。

```bash
./scripts/install.sh --tool copilot
```

然后在 GitHub Copilot 中激活：
```
Use the Frontend Developer agent to review this component.
```

详见 [integrations/github-copilot/README.md](integrations/github-copilot/README.md)。
</details>

<details>
<summary><strong>Antigravity (Gemini)</strong></summary>

每个 Agent 会变成 `~/.gemini/config/skills/agency-<slug>/` 中的一个技能。

```bash
./scripts/install.sh --tool antigravity
```

在 Gemini 中配合 Antigravity 激活：
```
@agency-frontend-developer review this React component
```

详见 [integrations/antigravity/README.md](integrations/antigravity/README.md)。
</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

安装为 Gemini CLI 子 Agent。
在全新克隆的仓库上，请先生成 Gemini Agent 文件，再运行安装器。

```bash
./scripts/convert.sh --tool gemini-cli
./scripts/install.sh --tool gemini-cli
```

详见 [integrations/gemini-cli/README.md](integrations/gemini-cli/README.md)。
</details>

<details>
<summary><strong>OpenCode</strong></summary>

Agent 会被放到项目根目录下的 `.opencode/agents/`（项目级作用域）。

```bash
cd /your/project
/path/to/agency-agents/scripts/install.sh --tool opencode
```

或全局安装：
```bash
mkdir -p ~/.config/opencode/agents
cp integrations/opencode/agents/*.md ~/.config/opencode/agents/
```

在 OpenCode 中激活：
```
@backend-architect design this API.
```

详见 [integrations/opencode/README.md](integrations/opencode/README.md)。
</details>

<details>
<summary><strong>Cursor</strong></summary>

每个 Agent 会变成项目 `.cursor/rules/` 中的一个 `.mdc` 规则文件。

```bash
cd /your/project
/path/to/agency-agents/scripts/install.sh --tool cursor
```

当 Cursor 在项目中检测到规则时会自动应用。也可以显式引用：
```
Use the @security-engineer rules to review this code.
```

详见 [integrations/cursor/README.md](integrations/cursor/README.md)。
</details>

<details>
<summary><strong>Aider</strong></summary>

`CONVENTIONS.md` 是名单索引——包含每个 Agent 的名称、描述，以及
其完整指令的路径。Aider 会把约定文件在整个会话中保留在上下文中，
而全部 Agent 正文合计约一百万 token，因此
该文件只列出 Agent 而不内联它们。

```bash
cd /your/project
/path/to/agency-agents/scripts/install.sh --tool aider
```

然后在你的 Aider 会话中引用 Agent：
```
Use the Frontend Developer agent to refactor this component.
```

当你需要某个 Agent 的完整指令时，读取它的文件：
```
/read-only /path/to/agency-agents/engineering/engineering-frontend-developer.md
```

详见 [integrations/aider/README.md](integrations/aider/README.md)。
</details>

<details>
<summary><strong>Windsurf</strong></summary>

所有 Agent 会被编译到项目根目录下的 `.windsurfrules`。

```bash
cd /your/project
/path/to/agency-agents/scripts/install.sh --tool windsurf
```

在 Windsurf 的 Cascade 中引用 Agent：
```
Use the Reality Checker agent to verify this is production ready.
```

详见 [integrations/windsurf/README.md](integrations/windsurf/README.md)。
</details>

<details>
<summary><strong>OpenClaw</strong></summary>

每个 Agent 会变成一个工作区，包含 `SOUL.md`、`AGENTS.md` 和 `IDENTITY.md`，位于 `~/.openclaw/agency-agents/`。

```bash
./scripts/convert.sh --tool openclaw
./scripts/install.sh --tool openclaw
```

如果 `openclaw` CLI 可用，安装器会自动注册每个工作区。
安装后运行 `openclaw gateway restart`，让新 Agent 生效。

详见 [integrations/openclaw/README.md](integrations/openclaw/README.md)。

</details>

<details>
<summary><strong>Qwen Code</strong></summary>

SubAgent 会安装到项目根目录下的 `.qwen/agents/`（项目级作用域）。

> 需要 Qwen Code 0.25.1 或更高版本。更早的版本无法启动代码示例中包含 `${…}` 占位符的 Agent（[#1081](https://github.com/msitarzewski/agency-agents/issues/1081)）。

```bash
# Convert and install (run from your project root)
cd /your/project
./scripts/convert.sh --tool qwen
./scripts/install.sh --tool qwen
```

**在 Qwen Code 中的用法：**
- 按名称引用：`Use the frontend-developer agent to review this component`
- 或让 Qwen 根据任务上下文自动委派
- 在交互模式下通过 `/agents` 命令管理

> 📚 [Qwen SubAgents 文档](https://qwenlm.github.io/qwen-code-docs/en/users/features/sub-agents/)

</details>

<details>
<summary><strong>Kimi Code</strong></summary>

Agent 会被转换为 Kimi Code CLI 格式（YAML + 系统提示词），并安装到 `~/.config/kimi/agents/`。

```bash
# Convert and install
./scripts/convert.sh --tool kimi
./scripts/install.sh --tool kimi
```

**配合 Kimi Code 使用：**
```bash
# Use an agent
kimi --agent-file ~/.config/kimi/agents/frontend-developer/agent.yaml

# In a project
kimi --agent-file ~/.config/kimi/agents/frontend-developer/agent.yaml \
     --work-dir /your/project \
     "Review this React component"
```

详见 [integrations/kimi/README.md](integrations/kimi/README.md)。

</details>

<details>
<summary><strong>Codex</strong></summary>

每个 Agent 会被转换为 Codex 自定义 Agent TOML 文件，并安装到 `~/.codex/agents/`。

```bash
./scripts/convert.sh --tool codex
./scripts/install.sh --tool codex
```

然后在 Codex 中按名称引用该自定义 Agent：
```
Use the Frontend Developer agent to review this component.
```

详见 [integrations/codex/README.md](integrations/codex/README.md)。
</details>

<details>
<summary><strong>DeepSeek Harness</strong></summary>

每个 Agent 会变成 `${DSH_HOME:-$HOME/.dsh}/skills/agency-<slug>/` 中的一个 DSH 技能（带 Agent-Skills frontmatter 的 `SKILL.md`）。技能是实时发现的——无需重启。

```bash
./scripts/convert.sh --tool dsh
./scripts/install.sh --tool dsh
```

自定义用户主目录：
```bash
DSH_HOME=~/.config/dsh ./scripts/install.sh --tool dsh
```

项目级作用域安装（在项目根目录运行）：
```bash
DSH_SKILLS_DIR=.dsh/skills ./scripts/install.sh --tool dsh
```

在 DeepSeek Harness 中激活——默认可由用户和模型调用：
```
/agency-frontend-developer review this React component
```

详见 [integrations/dsh/README.md](integrations/dsh/README.md)。
</details>

---

### 变更后重新生成

当你新增 Agent 或编辑现有 Agent 后，请重新生成所有集成文件：

```bash
./scripts/convert.sh                    # regenerate all (serial)
./scripts/convert.sh --parallel         # regenerate all in parallel (faster)
./scripts/convert.sh --tool codex       # regenerate just one tool
./scripts/convert.sh --tool cursor      # regenerate just one tool
```

---

## 🗺️ 路线图

- [ ] 交互式 Agent 选择器 Web 工具
- [x] 多 Agent 工作流示例——参见 [examples/](examples/)
- [x] 多工具集成脚本（Claude Code、GitHub Copilot、Antigravity、Gemini CLI、OpenCode、OpenClaw、Cursor、Aider、Windsurf、Qwen Code、Kimi Code、Codex、Osaurus、Hermes）
- [ ] Agent 设计视频教程
- [ ] 社区 Agent 市场
- [ ] 用于项目匹配的 Agent "人格测验"
- [ ] "每周 Agent" 展示系列

---

## 🌐 社区翻译与本地化

由社区维护的翻译与区域适配版本。这些项目独立维护——覆盖范围与版本兼容性请参见各自仓库。

| 语言 | 维护者 | 链接 | 说明 |
|----------|-----------|------|-------|
| 🇨🇳 简体中文 (zh-CN) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-zh](https://github.com/jnMetaCode/agency-agents-zh) | 141 个翻译 Agent + 46 个中国市场原创 Agent |
| 🇨🇳 简体中文 (zh-CN) | [@dsclca12](https://github.com/dsclca12) | [agent-teams](https://github.com/dsclca12/agent-teams) | 独立翻译，含 Bilibili、微信、小红书本地化 |
| 🇧🇷 Português brasileiro (pt-BR) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-pt-BR](https://github.com/jnMetaCode/agency-agents-pt-BR) | 已翻译 184 个上游 Agent；欢迎巴西市场相关 PR |
| 🇷🇺 Русский (ru) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-ru](https://github.com/jnMetaCode/agency-agents-ru) | 已翻译 184 个上游 Agent；欢迎俄罗斯市场相关 PR |
| 🇮🇩 Bahasa Indonesia (id) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-id](https://github.com/jnMetaCode/agency-agents-id) | 已翻译 184 个上游 Agent；欢迎印尼市场相关 PR |
| 🇸🇦 العربية (ar) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-ar](https://github.com/jnMetaCode/agency-agents-ar) | 已翻译 184 个上游 Agent；欢迎阿拉伯市场相关 PR |
| 🇰🇷 한국어 (ko) | [@jnMetaCode](https://github.com/jnMetaCode) | [agency-agents-ko](https://github.com/jnMetaCode/agency-agents-ko) | 已完整翻译 184 个上游 Agent；欢迎韩国相关 PR |
| 🇯🇵 日本語 (ja-JP) | [@sscodeai](https://github.com/sscodeai) | [agency-agents-ja](https://github.com/sscodeai/agency-agents-ja) | 281 个日本本地化 Agent + 97 个日本市场原创 Agent + 27 个工作流 |
| 🇻🇳 Tiếng Việt (vi-VN) | [@rodonguyen](https://github.com/rodonguyen) | [agency-agents](https://github.com/rodonguyen/agency-agents) | 面向 README、快速开始与高频文档的越南语入门本地化 |

想添加翻译？开一个 issue，我们会在这里链接。

---

## 📜 许可证

MIT License——可自由用于商业或个人用途。署名感谢但非必需。

---

## 🙏 致谢

这一切始于一个关于 AI Agent 专项化的 Reddit 帖子，如今已成长为非凡之物——**覆盖每个部门的 230+ 个 Agent**，背后是来自世界各地贡献者组成的社区。本仓库中的每个 Agent 之所以存在，都是因为有人愿意认真编写它、测试它并分享它。

致每一位提交过 PR、提过 issue、发起过 Discussion，或只是试用了某个 Agent 并告诉我们哪些地方好用的人——谢谢你们。The Agency 能不断变好，正是因为你们。

---

## 💬 社区

- **GitHub Discussions**：[分享你的成功故事](https://github.com/msitarzewski/agency-agents/discussions)
- **Issues**：[报告 bug 或请求功能](https://github.com/msitarzewski/agency-agents/issues)
- **Reddit**：加入 r/ClaudeAI 的讨论
- **Twitter/X**：使用 #TheAgency 分享

---

## 🚀 开始使用

1. **浏览**上方的 Agent，找到适合你需求的专家
2. **复制** Agent 到 `~/.claude/agents/`，以便集成到 Claude Code
3. **激活** Agent：在你的 Claude 对话中引用它们
4. **定制** Agent 的人格与工作流，以满足你的具体需求
5. **分享**你的成果，并回馈社区

---

<div align="center">

**🎭 The Agency：你的 AI 梦之队正在等待 🎭**

[⭐ 给本仓库点 Star](https://github.com/msitarzewski/agency-agents) • [🍴 Fork 它](https://github.com/msitarzewski/agency-agents/fork) • [🐛 报告 issue](https://github.com/msitarzewski/agency-agents/issues) • [❤️ 赞助](https://github.com/sponsors/msitarzewski)

由社区打造，为社区服务，倾注 ❤️

</div>
