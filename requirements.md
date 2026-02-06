# Skills Manager 需求文档

> 一个全面的 OpenClaw Skills 管理系统

---

## 1. 项目概述

### 1.1 目标
构建一个集中式的 Skills 管理平台，提供 skills 的全生命周期管理、智能生成、安全审计和社交共享功能。

### 1.2 核心价值
- **效率提升**: 统一入口管理所有 skills，减少重复劳动
- **智能增强**: 基于历史数据自动生成和优化 skills
- **安全保障**: 敏感信息检测与防护
- **生态共建**: 促进 skills 的共享与复用

---

## 2. 支持的 AI 编程工具

Skills Manager 需要支持以下主流 AI 编程工具的生态集成：

| 工具名称 | 开发商 | 特点 | 集成方式 |
|---------|--------|------|----------|
| **GitHub Copilot** | GitHub/Microsoft | 最广泛使用的 AI 编程助手，支持代码补全和 Chat | VS Code/JetBrains/Neovim 插件 |
| **Claude Code** | Anthropic | 终端 AI 编程助手，强大的代码理解和编辑能力 | CLI 工具 |
| **OpenAI Codex** | OpenAI | 基于 GPT-4 的编程 Agent，支持多文件编辑 | Web App / CLI / IDE 插件 |
| **Cursor** | Cursor Inc | AI 原生 IDE，基于 VS Code，支持多模型 | 独立 IDE |
| **Windsurf** | Codeium |  Cascade 智能体，支持自动执行和记忆 | 独立 IDE |
| **Kimi Code** (月之暗面) | Moonshot AI | 中文友好的 AI 编程助手 | IDE 插件 / Web |
| **Codeium** | Codeium | 免费替代方案，支持 70+ IDE | IDE 插件 |
| **Tabnine** | Tabnine | 企业级 AI 代码补全，支持私有模型 | IDE 插件 |
| **Amazon CodeWhisperer** | AWS | AWS 生态集成，支持安全扫描 | IDE 插件 / CLI |
| **JetBrains AI** | JetBrains | 深度集成 JetBrains 全家桶 | IDE 内置 |
| **CodeGeeX** | 智谱 AI | 开源中文编程助手 | IDE 插件 |
| **通义灵码** | 阿里云 | 阿里系代码助手，支持企业知识库 | IDE 插件 |
| **文心快码** | 百度 | 百度代码助手，中文支持好 | IDE 插件 |
| **Gemini Code Assist** | Google | Google 官方编程助手 | IDE 插件 |
| **Continue** | Continue Dev | 开源 AI 编程助手，支持多模型 | VS Code 插件 |

### 2.2 开源 AI 编程工具

Skills Manager 特别加强对开源工具的支持：

| 工具名称 | 开发商 | 许可证 | 特点 | 集成方式 |
|---------|--------|--------|------|----------|
| **OpenCode** | AnomalyCo | 开源 | Claude Code 的开源替代，支持多模型、客户端/服务器架构 | CLI / Desktop |
| **Continue** | Continue Dev | Apache 2.0 | 开源 CLI + IDE 扩展，支持 Headless/TUI 模式 | CLI / VS Code / JetBrains |
| **Cline** | Cline Bot Inc | Apache 2.0 | VS Code 扩展，支持 MCP、浏览器操作、多模型 | VS Code 扩展 |
| **Roo Code** | Roo Code Inc | Apache 2.0 | 多模式 AI 团队（Code/Architect/Ask/Debug），MCP 支持 | VS Code 扩展 |
| **OpenHands** | All-Hands AI | MIT | AI-Driven Development 平台，SDK/CLI/GUI/Cloud | CLI / GUI / Cloud |
| **Continue** | Continue Dev | Apache 2.0 | 开源 AI 编程助手，支持多模型 | VS Code 扩展 |
| **Aider** | Paul Gauthier | Apache 2.0 | 终端 AI 配对编程，支持多文件编辑 | CLI |
| **Supermaven** | Supermaven | 免费增值 | 免费无限使用的基础版 | IDE 插件 |
| **CodeGPT** | Cohere | 开源 | 开源 AI 编程助手 | IDE 插件 |
| **Tabby** | TabbyML | Apache 2.0 | 自托管 AI 代码补全 | 自托管 |
| **GPT4All** | Nomic AI | 开源 | 本地运行的 LLM，支持代码生成 | 桌面应用 |
| **Ollama** | Ollama | MIT | 本地运行开源 LLM，支持代码模型 | CLI / API |
| **LLM Studio** | Lightning AI | 开源 | 本地 LLM 管理和交互 | 桌面应用 |

#### 2.2.1 开源工具优先支持策略

由于开源工具的可扩展性和可定制性，Skills Manager 对开源工具提供优先支持：

- **深度集成**: 与开源工具的 API 和扩展点深度集成
- **插件系统**: 允许为开源工具开发自定义插件
- **本地优先**: 支持本地运行的开源模型和工具
- **社区生态**: 集成开源社区的技能共享机制

---

### 2.3 多编程工具支持

#### 2.3.1 统一 Skill 接口
为不同编程工具提供统一的 Skill 调用接口：

```typescript
interface CodingToolAdapter {
  name: string;
  type: 'ide' | 'cli' | 'agent';
  
  // 调用 Skill
  invokeSkill(skillId: string, params: any): Promise<Result>;
  
  // 获取上下文
  getContext(): Promise<Context>;
  
  // 应用修改
  applyEdit(edit: EditOperation): Promise<void>;
  
  // 发送消息
  sendMessage(message: string): Promise<void>;
}
```

#### 2.3.2 工具适配器实现
- [ ] **VS Code Extension Adapter** - 支持 Copilot、Cursor、Continue 等
- [ ] **CLI Adapter** - 支持 Claude Code、Codex CLI 等
- [ ] **IDE Plugin Adapter** - 支持 JetBrains、Cursor IDE 等
- [ ] **Agent Adapter** - 支持 OpenAI Codex Agent、Claude Code Agent 等

#### 2.3.3 上下文同步
- [ ] 在不同工具间同步 Skill 执行上下文
- [ ] 支持跨工具的工作流接续
- [ ] 共享 Skill 执行历史和状态

---

## 3. 功能需求

### 3.1 Skill 生命周期管理

#### 3.1.1 查看与浏览
- [ ] **本地 Skills 列表**: 扫描并展示所有已安装的 skills
  - 系统级: `/usr/lib/node_modules/openclaw/skills/`
  - 用户级: `~/.openclaw/extensions/<channel>/skills/`
  - 项目级: `./skills/`
- [ ] **Skill 详情展示**: 读取 SKILL.md，展示名称、描述、版本、作者、依赖等信息
- [ ] **分类与标签**: 按功能类别（工具类、集成类、娱乐类等）自动分类
- [ ] **搜索与筛选**: 支持关键词搜索、状态筛选（ready/missing/disabled）

#### 3.1.2 启用与禁用
- [ ] 一键启用/禁用 skill
- [ ] 批量操作支持
- [ ] 依赖检查（禁用前检查是否有其他 skill 依赖）

#### 3.1.3 安装与卸载
- [ ] **本地安装**: 从本地路径安装 skill
- [ ] **远程安装**: 从 ClawHub 安装
- [ ] **自动安装**: 根据使用场景自动推荐并安装缺失的 skills
- [ ] **卸载清理**: 完全卸载并清理相关配置

#### 3.1.4 更新管理
- [ ] 检查 skill 更新
- [ ] 批量更新
- [ ] 版本回滚

---

### 3.2 多工具使用 Skills

#### 3.2.1 跨工具调用
- [ ] 统一接口封装，支持多种工具调用方式:
  - CLI 命令行
  - Python API
  - HTTP REST API
  - WebSocket 实时通信

#### 3.2.2 工具适配器
- [ ] 为常用工具提供 skill 适配层:
  - Docker 容器化运行
  - Kubernetes 集群部署
  - Serverless 函数执行
  - 本地沙箱环境

#### 3.2.3 管道与编排
- [ ] Skill 组合: 将多个 skills 串联成工作流
- [ ] 条件分支: 根据输入条件选择不同的 skill 路径
- [ ] 并行执行: 支持多个 skills 并发运行

---

### 3.3 Skills 管理界面

#### 3.3.1 Dashboard 仪表盘
```
┌─────────────────────────────────────────────────────────┐
│  Skills Manager Dashboard                               │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │ 总计: 58 │ │ 就绪: 42 │ │ 缺失: 12 │ │ 禁用: 4  │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
├─────────────────────────────────────────────────────────┤
│  最近使用                  热门 Skills                  │
│  • weather (10次)          • paper-downloader           │
│  • feishu-doc (8次)        • github                     │
│  • tmux (5次)              • healthcheck                │
├─────────────────────────────────────────────────────────┤
│  快捷操作                                                │
│  [搜索 Skills] [安装新 Skill] [生成 Skill] [共享]        │
└─────────────────────────────────────────────────────────┘
```

#### 3.3.2 Skill 浏览器
- [ ] 卡片式/列表式视图切换
- [ ] 详细信息面板
- [ ] 快速操作按钮（启用/禁用/更新/卸载）
- [ ] 依赖关系图可视化

#### 3.3.3 使用频率统计
- [ ] **全局统计**:
  - 使用次数 Top 10
  - 使用趋势图表（日/周/月）
  - 成功率统计
- [ ] **单个 Skill 统计**:
  - 调用次数
  - 平均执行时间
  - 错误率
  - 最后一次使用时间
- [ ] **会话级统计**:
  - 当前会话使用的 skills
  - 技能组合模式分析

#### 3.3.4 数据导出
- [ ] 导出使用报告（PDF/CSV/JSON）
- [ ] 生成使用建议

---

### 3.4 基于历史 Prompt 自动生成 Skills

#### 3.4.1 历史数据分析
- [ ] 读取会话历史（`memory/` 目录）
- [ ] 识别重复任务模式
- [ ] 提取高频操作序列

#### 3.4.2 Skill 智能生成
- [ ] **模板匹配**: 识别常见任务模式，生成对应 skill
- [ ] **代码生成**: 根据自然语言描述生成 skill 代码
- [ ] **流程提取**: 从多轮对话中提取可复用的工作流
- [ ] **自动命名**: 基于功能自动生成 skill 名称和描述

#### 3.4.3 生成示例
```
历史对话分析:
- 用户多次询问: "下载arxiv论文xxx"
- 操作序列: 搜索 → 下载 → 翻译 → 发送

自动生成 Skill: paper-assistant
功能:
- 接受 arxiv ID 或论文名称
- 自动下载
- 可选翻译
- 发送给用户
```

#### 3.4.4 生成审核
- [ ] 生成预览
- [ ] 用户确认
- [ ] 一键安装到本地

---

### 3.5 基于历史需求优化 Skills

#### 3.5.1 性能分析
- [ ] 识别执行缓慢的 skills
- [ ] 分析资源占用情况
- [ ] 瓶颈定位

#### 3.5.2 功能增强建议
- [ ] 根据用户反馈（错误、重试）建议改进点
- [ ] 推荐添加新参数或选项
- [ ] 错误处理优化建议

#### 3.5.3 自动优化
- [ ] 缓存策略优化
- [ ] 并行化改造建议
- [ ] 依赖瘦身

---

### 3.6 云端 Skills 管理

#### 3.6.1 云端仓库集成
- [ ] **ClawHub 集成**: 无缝对接 clawhub.com
- [ ] **GitHub 集成**: 支持从 GitHub repo 安装 skills
- [ ] **私有仓库**: 支持企业私有 skill 仓库

#### 3.6.2 自动发现与安装
```yaml
场景: 用户使用 "翻译论文" 功能
触发: 检测到未安装 paper-translator
动作:
  1. 搜索 ClawHub 找到匹配 skill
  2. 展示推荐: "找到 paper-translator，是否安装？"
  3. 用户确认后自动安装
  4. 继续执行原任务
```

- [ ] 意图识别: 根据用户输入识别需要的 skills
- [ ] 智能推荐: 基于场景推荐相关 skills
- [ ] 一键安装: 确认后自动完成安装流程

#### 3.6.3 版本管理
- [ ] 锁定 skill 版本
- [ ] 版本对比
- [ ] 自动更新策略配置

---

### 3.7 Skills 安全

#### 3.7.1 密码管理

**敏感信息检测**
- [ ] **密码模式识别**: 自动检测代码中的密码
  - 硬编码密码检测（password = "xxx"）
  - 配置文件密码检测
  - 正则表达式匹配常见密码模式
- [ ] **凭据扫描**: 扫描常见凭据类型
  - 数据库连接字符串（含密码）
  - SSH 密钥/密码
  - FTP/SFTP 凭据

**凭据加密存储**
- [ ] **本地密钥库**: 使用系统密钥库安全存储
  - macOS: Keychain
  - Windows: Credential Manager
  - Linux: Secret Service / libsecret
- [ ] **加密存储文件**: 本地加密存储凭据
  - AES-256 加密
  - 主密码保护

**凭据注入机制**
- [ ] **环境变量注入**: 运行时安全注入凭据
  ```yaml
  # Skill 配置示例
  credentials:
    - name: "db_password"
      source: "keyring"  # 从系统密钥库获取
      target_env: "DB_PASSWORD"
  ```
- [ ] **运行时替换**: 自动替换代码中的占位符
  - 代码中: `password = "${DB_PASSWORD}"`
  - 运行时自动替换为真实值

#### 3.7.2 Key 管理

**API Key 生命周期管理**
- [ ] **集中化 Key 存储**: 统一管理中心
  - 支持多种 Key 类型（OpenAI、Anthropic、AWS 等）
  - 分类管理（开发/测试/生产）
- [ ] **Key 使用监控**: 监控 Key 使用情况
  - 调用次数统计
  - 消费金额追踪
  - 异常使用检测

**Key 安全策略**
- [ ] **环境隔离**: 不同环境使用不同 Key
  - 开发/测试/生产隔离
  - 不同项目隔离
- [ ] **权限控制**: 限制 Key 的使用范围
  - 指定哪些 skill 可以使用
  - 调用频率限制

**Key 配置示例**
```yaml
api_keys:
  openai:
    - name: "prod-key"
      key: "${KEYRING_OPENAI_PROD}"  # 从密钥库引用
      allowed_skills: ["paper-translator", "doc-generator"]
      
  anthropic:
    - name: "claude-key"
      key: "${KEYRING_CLAUDE}"
      rate_limit: "100/hour"
```

**CLI 使用示例**
```bash
# 管理密码
$ skm credential add db_password --type password
$ skm credential list
$ skm credential inject my-skill --env DB_PASSWORD

# 管理 API Key
$ skm key add openai --name prod-key --key sk-xxx
$ skm key list
$ skm key delete prod-key
```

---

### 3.8 Skills 共享

#### 3.8.1 本地共享
- [ ] 导出 skill 为压缩包
- [ ] 生成分享链接
- [ ] 团队协作空间

#### 3.8.2 发布到云端
- [ ] 一键发布到 ClawHub
- [ ] 版本管理
- [ ] 更新日志维护

#### 3.8.3 社区功能
- [ ] Skill 评分与评论
- [ ] 使用统计展示
- [ ] 作者主页
- [ ] 贡献者列表

#### 3.8.4 权限管理
- [ ] 公开/私有设置
- [ ] 协作者管理
- [ ] 组织/团队共享

---

## 4. 技术架构

### 4.1 系统架构
```
┌─────────────────────────────────────────────────────────────┐
│                    Skills Manager UI                        │
│         (CLI / Web Dashboard / VS Code Extension)           │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      Core Services                          │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │  Registry  │ │  Generator │ │  Security  │              │
│  │  Service   │ │  Service   │ │  Scanner   │              │
│  └────────────┘ └────────────┘ └────────────┘              │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │ Analytics  │ │   Cloud    │ │  Sharing   │              │
│  │  Service   │ │  Service   │ │  Service   │              │
│  └────────────┘ └────────────┘ └────────────┘              │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                      Data Layer                             │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐              │
│  │   Local    │ │   Memory   │ │   Cloud    │              │
│  │   Skills   │ │   History  │ │   Registry │              │
│  └────────────┘ └────────────┘ └────────────┘              │
└─────────────────────────────────────────────────────────────┘
```

### 4.2 技术栈建议
- **CLI**: Python + Click / Node.js + Commander
- **Backend**: Python FastAPI / Node.js Express
- **Frontend**: React / Vue.js
- **Database**: SQLite (本地) / PostgreSQL (云端)
- **Storage**: 本地文件系统 + S3/MinIO

---

## 4. 实现路线图

### Phase 1: 基础功能 (MVP)
- [ ] Skill 列表查看
- [ ] 启用/禁用/卸载
- [ ] 基本统计

### Phase 2: 云端集成
- [ ] ClawHub 集成
- [ ] 自动发现与安装
- [ ] 版本管理

### Phase 3: 智能化
- [ ] 使用频率分析
- [ ] 自动生成 Skills
- [ ] 优化建议

### Phase 4: 安全与共享
- [ ] 安全扫描
- [ ] 共享功能
- [ ] 社区生态

---

## 6. 附录

### 6.1 参考资源
- OpenClaw Docs: <https://docs.openclaw.ai>
- ClawHub: <https://clawhub.com>
- Skill 开发规范

### 6.2 相关项目
- `clawhub` CLI 工具
- OpenClaw 内置 skills 系统
