import { Credential, ApiKey } from '../types';
import * as fs from 'fs-extra';
import * as path from 'path';
import { createHash, randomBytes, createCipheriv, createDecipheriv } from 'crypto';

const SERVICE_NAME = 'skills_manager';
const ALGORITHM = 'aes-256-gcm';

export class SecurityManager {
  private configDir: string;
  private keysFile: string;
  private credsFile: string;
  private encryptionKey!: Buffer;

  constructor() {
    this.configDir = path.join(process.env.HOME || process.env.USERPROFILE || '.', '.skm');
    fs.ensureDirSync(this.configDir);
    this.keysFile = path.join(this.configDir, 'api_keys.json');
    this.credsFile = path.join(this.configDir, 'credentials.json');
    this.initEncryption();
  }

  private initEncryption(): void {
    const keyFile = path.join(this.configDir, '.key');
    if (fs.existsSync(keyFile)) {
      this.encryptionKey = fs.readFileSync(keyFile);
    } else {
      this.encryptionKey = randomBytes(32);
      fs.writeFileSync(keyFile, this.encryptionKey, { mode: 0o600 });
    }
  }

  private encrypt(text: string): string {
    const iv = randomBytes(16);
    const cipher = createCipheriv(ALGORITHM, this.encryptionKey, iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    const authTag = cipher.getAuthTag();
    return iv.toString('hex') + ':' + authTag.toString('hex') + ':' + encrypted;
  }

  private decrypt(text: string): string {
    const parts = text.split(':');
    const iv = Buffer.from(parts[0], 'hex');
    const authTag = Buffer.from(parts[1], 'hex');
    const encrypted = parts[2];
    const decipher = createDecipheriv(ALGORITHM, this.encryptionKey, iv);
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  }

  // ========== 密码管理（文件存储）==========

  async addCredential(name: string, value: string, type: string = 'password'): Promise<boolean> {
    try {
      const creds = await this.loadCreds();
      creds[name] = {
        value: this.encrypt(value),
        type,
        createdAt: new Date().toISOString(),
        lastUsed: undefined
      };
      await this.saveCreds(creds);
      return true;
    } catch (error) {
      console.error('Error adding credential:', error);
      return false;
    }
  }

  async getCredential(name: string): Promise<string | null> {
    try {
      const creds = await this.loadCreds();
      if (creds[name]) {
        creds[name].lastUsed = new Date().toISOString();
        await this.saveCreds(creds);
        return this.decrypt(creds[name].value);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  async listCredentials(): Promise<Credential[]> {
    const creds = await this.loadCreds();
    return Object.entries(creds).map(([name, info]: [string, any]) => ({
      name,
      type: info.type || 'password',
      createdAt: info.createdAt,
      lastUsed: info.lastUsed
    }));
  }

  async deleteCredential(name: string): Promise<boolean> {
    try {
      const creds = await this.loadCreds();
      delete creds[name];
      await this.saveCreds(creds);
      return true;
    } catch (error) {
      return false;
    }
  }

  async injectEnv(name: string, envVar: string): Promise<boolean> {
    const value = await this.getCredential(name);
    if (value) {
      process.env[envVar] = value;
      return true;
    }
    return false;
  }

  // ========== API Key 管理 ==========

  async addApiKey(provider: string, name: string, key: string, 
                  allowedSkills: string[] = ['*'], 
                  rateLimit: string = '100/hour'): Promise<boolean> {
    try {
      const keys = await this.loadKeys();
      if (!keys[provider]) {
        keys[provider] = {};
      }
      
      keys[provider][name] = {
        value: this.encrypt(key),
        allowedSkills,
        rateLimit,
        createdAt: new Date().toISOString(),
        usageCount: 0
      };
      await this.saveKeys(keys);
      return true;
    } catch (error) {
      console.error('Error adding API key:', error);
      return false;
    }
  }

  async getApiKey(provider: string, name: string): Promise<string | null> {
    try {
      const keys = await this.loadKeys();
      if (keys[provider]?.[name]) {
        keys[provider][name].usageCount = (keys[provider][name].usageCount || 0) + 1;
        await this.saveKeys(keys);
        return this.decrypt(keys[provider][name].value);
      }
      return null;
    } catch (error) {
      return null;
    }
  }

  async listApiKeys(): Promise<Record<string, Record<string, any>>> {
    // 返回不含实际 key 值的列表
    const keys = await this.loadKeys();
    const result: Record<string, Record<string, any>> = {};
    
    for (const [provider, keyList] of Object.entries(keys)) {
      result[provider] = {};
      for (const [name, info] of Object.entries(keyList as Record<string, any>)) {
        const { value, ...rest } = info;
        result[provider][name] = rest;
      }
    }
    return result;
  }

  async deleteApiKey(provider: string, name: string): Promise<boolean> {
    try {
      const keys = await this.loadKeys();
      if (keys[provider]) {
        delete keys[provider][name];
        if (Object.keys(keys[provider]).length === 0) {
          delete keys[provider];
        }
        await this.saveKeys(keys);
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  async checkSkillAccess(provider: string, name: string, skillName: string): Promise<boolean> {
    const keys = await this.loadKeys();
    if (!keys[provider]?.[name]) {
      return false;
    }
    const allowed = keys[provider][name].allowedSkills || ['*'];
    return allowed.includes('*') || allowed.includes(skillName);
  }

  // ========== 辅助方法 ==========

  private async loadCreds(): Promise<Record<string, any>> {
    if (await fs.pathExists(this.credsFile)) {
      return fs.readJson(this.credsFile);
    }
    return {};
  }

  private async saveCreds(creds: Record<string, any>): Promise<void> {
    await fs.writeJson(this.credsFile, creds, { spaces: 2 });
    fs.chmodSync(this.credsFile, 0o600);
  }

  private async loadKeys(): Promise<Record<string, Record<string, any>>> {
    if (await fs.pathExists(this.keysFile)) {
      return fs.readJson(this.keysFile);
    }
    return {};
  }

  private async saveKeys(keys: Record<string, Record<string, any>>): Promise<void> {
    await fs.writeJson(this.keysFile, keys, { spaces: 2 });
    fs.chmodSync(this.keysFile, 0o600);
  }
}
