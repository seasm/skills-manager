# NPM 发布指南

## 📦 将 Skills Manager 打包为 NPM 包

### 1. 准备工作

确保你已经：
- 注册了 npm 账号: https://www.npmjs.com/signup
- 登录 npm: `npm login`
- 已构建项目: `npm run build`

### 2. 包名设置

当前配置：
```json
{
  "name": "@openclaw/skills-manager",
  "version": "0.1.0"
}
```

**选项 1: 使用 @scope 包名（推荐）**
```json
{
  "name": "@openclaw/skills-manager"
}
```
- 需要创建 openclaw 组织: https://www.npmjs.com/org/create
- 或使用你的个人 scope: `@yourname/skills-manager`

**选项 2: 使用普通包名**
```json
{
  "name": "openclaw-skills-manager"
}
```

### 3. 发布步骤

#### 步骤 1: 更新版本号
```bash
# 补丁版本 (0.1.0 -> 0.1.1)
npm version patch

# 次要版本 (0.1.0 -> 0.2.0)
npm version minor

# 主要版本 (0.1.0 -> 1.0.0)
npm version major
```

#### 步骤 2: 构建项目
```bash
npm run build
```

#### 步骤 3: 发布到 NPM
```bash
# 发布公开包（scoped 包需要 --access public）
npm publish --access public

# 如果是非 scoped 包
npm publish
```

### 4. 本地测试安装

发布前可以本地测试：

```bash
# 创建测试目录
mkdir /tmp/test-skm && cd /tmp/test-skm

# 本地安装测试
npm install /root/.openclaw/workspace/skills-manager

# 测试命令
npx skm --help
npx skm list
```

### 5. 用户使用方式

发布后，用户可以通过以下方式安装：

#### 全局安装（推荐）
```bash
# 安装
npm install -g @openclaw/skills-manager

# 使用
skm --help
skm list
skm credential add mypassword
```

#### 本地安装
```bash
# 安装到项目
npm install @openclaw/skills-manager

# 使用 npx 运行
npx skm list
npx skm stats
```

#### 使用 npx（无需安装）
```bash
npx @openclaw/skills-manager list
npx @openclaw/skills-manager stats
```

### 6. 发布配置说明

#### package.json 关键字段
```json
{
  "name": "@openclaw/skills-manager",    // 包名
  "version": "0.1.0",                     // 版本号
  "bin": {                                // 命令行入口
    "skm": "dist/index.js",
    "skills-manager": "dist/index.js"
  },
  "files": [                              // 发布的文件
    "dist/**/*",
    "README.md",
    "LICENSE"
  ],
  "scripts": {
    "prepublishOnly": "npm run build"     // 发布前自动构建
  }
}
```

#### 文件说明
- `files`: 指定哪些文件会发布到 npm
- `bin`: 定义全局命令，`npm install -g` 后会创建软链接
- `prepublishOnly`: 发布前自动执行的脚本

### 7. 更新发布

```bash
# 1. 修改代码
# 2. 更新版本号
npm version patch

# 3. 自动构建并发布
npm publish --access public
```

### 8. 常见问题

**Q: 发布时提示权限错误？**
```bash
# 确保已登录
npm login

# 检查当前用户
npm whoami
```

**Q: scoped 包发布失败？**
```bash
# scoped 包需要加 --access public
npm publish --access public
```

**Q: 包名已被占用？**
- 更换包名
- 或使用 @scope 方式

**Q: 如何撤销发布？**
```bash
# 72 小时内可以撤销
npm unpublish @openclaw/skills-manager@0.1.0

# 超过 72 小时需要联系 npm 支持
```

### 9. 最佳实践

1. **版本管理**: 遵循语义化版本 (SemVer)
   - patch: bug 修复 (1.0.0 -> 1.0.1)
   - minor: 新功能 (1.0.0 -> 1.1.0)
   - major: 破坏性变更 (1.0.0 -> 2.0.0)

2. **发布前检查清单**
   - [ ] 代码已提交到 git
   - [ ] 版本号已更新
   - [ ] 已运行 `npm run build`
   - [ ] README.md 已更新
   - [ ] CHANGELOG.md 已更新（可选）

3. **文档**: 在 README 中添加安装说明

### 10. 快速命令参考

```bash
# 登录 npm
npm login

# 构建
npm run build

# 版本更新 + 发布
npm version patch && npm publish --access public

# 查看包信息
npm view @openclaw/skills-manager

# 安装测试
npm install -g @openclaw/skills-manager
```

---

## 🚀 现在就可以发布！

```bash
cd /root/.openclaw/workspace/skills_manager

# 1. 登录 npm
npm login

# 2. 构建
npm run build

# 3. 发布
npm publish --access public
```
