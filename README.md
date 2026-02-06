# Skills Manager v0.1.0 (Node.js)

OpenClaw Skills 管理工具 - Node.js 版本

## ✨ 已实现功能

### 1. Skill 生命周期管理
- `list` - 列出所有已安装的 skills（支持状态/分类筛选）
- `search` - 搜索 skills
- `info` - 查看 skill 详情
- `stats` - 显示统计信息
- `enable/disable` - 启用/禁用 skill

### 2. 密码管理
- `credential add` - 添加凭据（AES 加密存储）
- `credential list` - 列出所有凭据
- `credential delete` - 删除凭据
- `credential inject` - 将凭据注入环境变量

### 3. API Key 管理
- `key add` - 添加 API Key（加密存储）
- `key list` - 列出所有 API Keys
- `key delete` - 删除 API Key

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 构建
npm run build

# 查看帮助
node dist/index.js --help

# 列出所有 skills
node dist/index.js list

# 按分类筛选
node dist/index.js list --category 文档

# 查看统计
node dist/index.js stats

# 管理密码
node dist/index.js credential add db_password
node dist/index.js credential list
node dist/index.js credential inject db_password --env DB_PASSWORD

# 管理 API Key
node dist/index.js key add openai --name prod-key
node dist/index.js key list
```

## 📁 项目结构

```
skills_manager/
├── package.json           # 项目配置
├── tsconfig.json          # TypeScript 配置
├── requirements.md        # 完整需求文档
├── src/
│   ├── index.ts           # 入口
│   ├── types.ts           # 类型定义
│   ├── core/
│   │   ├── registry.ts    # Skill 注册表
│   │   └── security.ts    # 安全管理
│   └── commands/
│       ├── skills.ts      # Skill 命令
│       ├── credentials.ts # 凭据命令
│       └── keys.ts        # API Key 命令
└── dist/                  # 编译输出
```

## 🛡️ 安全特性

- 密码和 API Key 使用 AES-256-GCM 加密存储
- 加密密钥保存在 `~/.skm/.key`
- 凭据文件权限设置为 600

## 🔧 技术栈

- **Node.js** 18+
- **TypeScript** 5.3
- **Commander** - CLI 框架
- **Chalk** - 终端颜色
- **cli-table3** - 表格输出
- **Inquirer** - 交互式输入
- **fs-extra** - 文件操作
- **glob** - 文件匹配

## 📝 使用示例

```bash
# 1. 查看所有 skills
$ node dist/index.js list

# 2. 搜索 paper 相关 skills
$ node dist/index.js search paper

# 3. 添加数据库密码
$ node dist/index.js credential add db_password
? 请输入凭据值: ***
✓ 已添加凭据: db_password

# 4. 添加 OpenAI API Key
$ node dist/index.js key add openai --name prod-key --skills paper-translator
? 请输入 API Key: ***
✓ 已添加 API Key: openai/prod-key

# 5. 查看 API Keys
$ node dist/index.js key list
API Keys
├── openai
│   ├── prod-key (使用: 0次)
│   └── dev-key (使用: 5次)
└── anthropic
    └── claude-key (使用: 2次)
```

## 🎯 下一步计划

1. **v0.2.0** - 云端集成（ClawHub 安装/更新）
2. **v0.3.0** - 自动生成 Skills（基于历史 prompt）
3. **v0.4.0** - Web Dashboard

---

Made with ❤️ for OpenClaw
