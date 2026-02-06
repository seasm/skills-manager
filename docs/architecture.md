# 核心模块设计

## 1. Skill Registry (注册表)

负责管理本地所有 skills 的元数据。

```python
class SkillRegistry:
    def __init__(self):
        self.skills = {}
        self.load_all()
    
    def load_all(self):
        """扫描所有 skill 目录"""
        paths = [
            "/usr/lib/node_modules/openclaw/skills/",
            "~/.openclaw/extensions/*/skills/",
            "./skills/"
        ]
        # 扫描并解析 SKILL.md
    
    def get(self, name: str) -> Skill:
        """获取指定 skill"""
    
    def list_all(self, status=None, category=None) -> List[Skill]:
        """列出所有 skills，支持筛选"""
    
    def enable(self, name: str):
        """启用 skill"""
    
    def disable(self, name: str):
        """禁用 skill"""
    
    def uninstall(self, name: str):
        """卸载 skill"""
```

## 2. Usage Analytics (使用分析)

追踪和分析 skill 的使用情况。

```python
class UsageAnalytics:
    def record(self, skill_name: str, context: dict):
        """记录一次 skill 调用"""
    
    def get_stats(self, skill_name: str = None, 
                  period: str = "7d") -> Stats:
        """获取使用统计"""
    
    def get_trends(self) -> List[Trend]:
        """获取使用趋势"""
    
    def get_recommendations(self) -> List[Recommendation]:
        """基于使用模式推荐 skills"""
```

## 3. Skill Generator (生成器)

基于历史数据自动生成 skills。

```python
class SkillGenerator:
    def analyze_history(self, history: List[Session]) -> Patterns:
        """分析历史会话，识别重复模式"""
    
    def generate(self, pattern: Pattern) -> SkillDraft:
        """根据模式生成 skill 草稿"""
    
    def preview(self, draft: SkillDraft) -> str:
        """预览生成的 skill"""
    
    def install(self, draft: SkillDraft):
        """安装生成的 skill"""
```

## 4. Security Scanner (安全扫描)

扫描 skills 中的安全隐患。

```python
class SecurityScanner:
    PATTERNS = {
        "api_key": r"[a-zA-Z0-9]{32,}",
        "password": r"password\s*=\s*['\"][^'\"]+['\"]",
        "token": r"token\s*:?\s*['\"][a-zA-Z0-9_\-\.]+['\"]",
    }
    
    def scan(self, skill_path: str) -> ScanReport:
        """扫描单个 skill"""
    
    def scan_all(self) -> List[ScanReport]:
        """扫描所有 skills"""
    
    def score(self, report: ScanReport) -> int:
        """计算安全评分"""
```

## 5. Cloud Connector (云端连接)

与 ClawHub 等云端服务集成。

```python
class CloudConnector:
    def search(self, query: str) -> List[RemoteSkill]:
        """搜索云端 skills"""
    
    def install(self, skill_id: str, version: str = None):
        """从云端安装 skill"""
    
    def publish(self, skill_path: str, metadata: dict):
        """发布 skill 到云端"""
    
    def sync(self):
        """同步本地与云端状态"""
```

## 6. Auto Installer (自动安装)

根据使用场景自动推荐和安装 skills。

```python
class AutoInstaller:
    def detect_need(self, prompt: str) -> Optional[SkillNeed]:
        """检测用户输入中隐含的 skill 需求"""
    
    def suggest(self, need: SkillNeed) -> List[Suggestion]:
        """推荐合适的 skills"""
    
    def install_if_confirmed(self, suggestion: Suggestion):
        """用户确认后自动安装"""
```
