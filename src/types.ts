export interface Skill {
  name: string;
  description: string;
  version: string;
  author: string;
  path: string;
  status: 'ready' | 'missing' | 'disabled';
  category: string;
  usageCount: number;
  lastUsed?: string;
}

export interface SkillStats {
  total: number;
  ready: number;
  missing: number;
  disabled: number;
  categories: number;
}

export interface Credential {
  name: string;
  type: string;
  createdAt: string;
  lastUsed?: string;
}

export interface ApiKey {
  name: string;
  provider: string;
  allowedSkills: string[];
  rateLimit: string;
  createdAt: string;
  usageCount: number;
}
