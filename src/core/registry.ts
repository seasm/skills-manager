import { Skill, SkillStats } from '../types';
import * as fs from 'fs-extra';
import * as path from 'path';

export class SkillRegistry {
  private skills: Map<string, Skill> = new Map();
  private skillPaths: string[] = [
    '/usr/lib/node_modules/openclaw/skills/*',
    path.join(process.env.HOME || '~', '.openclaw/extensions/*/skills/*'),
    './skills/*'
  ];

  constructor() {
    // 同步加载
    this.loadAllSync();
  }

  private loadAllSync(): void {
    const { globSync } = require('glob');
    for (const pattern of this.skillPaths) {
      try {
        const matches = globSync(pattern);
        for (const skillPath of matches) {
          if (fs.statSync(skillPath).isDirectory()) {
            this.parseSkillSync(skillPath);
          }
        }
      } catch (error) {
        // 路径可能不存在，忽略错误
      }
    }
  }

  private parseSkillSync(skillPath: string): void {
    const skillMdPath = path.join(skillPath, 'SKILL.md');
    if (!fs.existsSync(skillMdPath)) {
      return;
    }

    const name = path.basename(skillPath);
    try {
      const content = fs.readFileSync(skillMdPath, 'utf-8');
      const lines = content.split('\n');
      
      let description = '';
      for (const line of lines) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith('#')) {
          description = trimmed;
          break;
        }
      }

      const disabledFile = path.join(skillPath, '.disabled');
      const status = fs.existsSync(disabledFile) ? 'disabled' : 'ready';

      const skill: Skill = {
        name,
        description: description.length > 100 ? description.slice(0, 100) + '...' : description,
        version: 'unknown',
        author: 'unknown',
        path: skillPath,
        status,
        category: this.categorize(name, content),
        usageCount: 0
      };

      this.skills.set(name, skill);
    } catch (error) {
      console.error(`Error parsing skill ${name}:`, error);
    }
  }

  private categorize(name: string, content: string): string {
    const nameLower = name.toLowerCase();
    const contentLower = content.toLowerCase();
    
    if (['paper', 'doc', 'note', 'feishu'].some(x => nameLower.includes(x))) {
      return '文档';
    } else if (['weather', 'time', 'health', 'check'].some(x => nameLower.includes(x))) {
      return '工具';
    } else if (['github', 'discord', 'telegram'].some(x => nameLower.includes(x))) {
      return '集成';
    } else if (contentLower.includes('翻译') || nameLower.includes('translate')) {
      return '翻译';
    }
    return '其他';
  }

  listAll(status?: string, category?: string): Skill[] {
    let skills = Array.from(this.skills.values());
    
    if (status) {
      skills = skills.filter(s => s.status === status);
    }
    if (category) {
      skills = skills.filter(s => s.category === category);
    }
    
    return skills.sort((a, b) => a.name.localeCompare(b.name));
  }

  get(name: string): Skill | undefined {
    return this.skills.get(name);
  }

  search(query: string): Skill[] {
    const queryLower = query.toLowerCase();
    return Array.from(this.skills.values()).filter(skill => 
      skill.name.toLowerCase().includes(queryLower) ||
      skill.description.toLowerCase().includes(queryLower)
    );
  }

  enable(name: string): boolean {
    const skill = this.skills.get(name);
    if (!skill) return false;

    const disabledFile = path.join(skill.path, '.disabled');
    if (fs.existsSync(disabledFile)) {
      fs.unlinkSync(disabledFile);
      skill.status = 'ready';
      return true;
    }
    return false;
  }

  disable(name: string): boolean {
    const skill = this.skills.get(name);
    if (!skill) return false;

    const disabledFile = path.join(skill.path, '.disabled');
    fs.writeFileSync(disabledFile, 'disabled');
    skill.status = 'disabled';
    return true;
  }

  getStats(): SkillStats {
    const skills = Array.from(this.skills.values());
    return {
      total: skills.length,
      ready: skills.filter(s => s.status === 'ready').length,
      missing: skills.filter(s => s.status === 'missing').length,
      disabled: skills.filter(s => s.status === 'disabled').length,
      categories: new Set(skills.map(s => s.category)).size
    };
  }

  recordUsage(name: string): void {
    const skill = this.skills.get(name);
    if (skill) {
      skill.usageCount++;
      skill.lastUsed = new Date().toISOString();
    }
  }
}
