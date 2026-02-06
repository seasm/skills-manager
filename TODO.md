# Skills Manager 开发任务清单

## 已创建的基础结构

```
skills_manager/
├── requirements.md          ✅ 完整需求文档
├── README.md               ✅ 项目说明
├── requirements.txt        ✅ Python 依赖
├── main.py                 ✅ 入口脚本
├── src/
│   ├── __init__.py         ✅ 包初始化
│   ├── core/
│   │   └── registry.py     ✅ Skill 注册表
│   └── ui/
│       └── cli.py          ✅ CLI 界面
└── docs/
    └── architecture.md     ✅ 架构设计
```

## 待实现功能（按优先级排序）

### P0 - 核心功能（1-2周）
- [ ] 完善 SkillRegistry
  - [ ] 完整解析 SKILL.md（支持 YAML frontmatter）
  - [ ] 状态检测（ready/missing/disabled）
  - [ ] 依赖关系解析
  
- [ ] 实现基础 CLI
  - [ ] list - 列出 skills
  - [ ] info - 查看详情
  - [ ] enable/disable - 启用/禁用
  - [ ] install/uninstall - 安装/卸载
  
- [ ] 使用统计
  - [ ] 记录调用日志
  - [ ] 基础统计报表

### P1 - 云端集成（1周）
- [ ] ClawHub 集成
  - [ ] search - 搜索云端 skills
  - [ ] install - 从云端安装
  - [ ] sync - 同步状态
  
- [ ] 自动发现
  - [ ] 意图识别
  - [ ] 智能推荐

### P2 - 智能化（2周）
- [ ] 历史分析
  - [ ] 读取 memory 文件
  - [ ] 模式识别
  
- [ ] Skill 生成
  - [ ] 模板系统
  - [ ] 代码生成
  - [ ] 预览与确认
  
- [ ] 优化建议
  - [ ] 性能分析
  - [ ] 改进建议

### P3 - 安全与共享（1-2周）
- [ ] 安全扫描
  - [ ] 敏感信息检测
  - [ ] 安全评分
  
- [ ] 共享功能
  - [ ] 导出/导入
  - [ ] 发布到 ClawHub

### P4 - Web 界面（可选，2周）
- [ ] Dashboard
- [ ] Skill 浏览器
- [ ] 可视化统计

## 快速启动

```bash
# 1. 进入目录
cd skills_manager

# 2. 安装依赖
pip install -r requirements.txt

# 3. 运行 CLI
python main.py --help

# 4. 列出所有 skills
python main.py list

# 5. 查看统计
python main.py stats
```

## 下一步建议

1. **先实现核心 CLI 功能** - 让用户能查看和管理 skills
2. **对接真实数据** - 读取 ~/.openclaw/ 下的真实配置
3. **增量迭代** - 逐步添加智能生成、安全扫描等高级功能
