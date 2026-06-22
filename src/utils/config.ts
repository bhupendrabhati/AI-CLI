import fs from 'fs-extra';
import path from 'path';
import os from 'os';
import { Config } from '../types';
import logger from './logger';

const CONFIG_DIR = path.join(os.homedir(), '.bhupendra');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

const defaultConfig: Config = {
  provider: 'openai',
  apiKey: '',
  model: 'gpt-4',
  theme: 'dark',
  autoSave: true,
  maxHistory: 100
};

export class ConfigManager {
  private config: Config;

  constructor() {
    this.config = this.loadConfig();
  }

  private loadConfig(): Config {
    try {
      if (fs.existsSync(CONFIG_FILE)) {
        const data = fs.readFileSync(CONFIG_FILE, 'utf-8');
        return { ...defaultConfig, ...JSON.parse(data) };
      }
    } catch (error) {
      logger.error('Failed to load config:', error);
    }
    return defaultConfig;
  }

  async saveConfig(): Promise<void> {
    try {
      await fs.ensureDir(CONFIG_DIR);
      await fs.writeJson(CONFIG_FILE, this.config, { spaces: 2 });
      logger.info('Config saved successfully');
    } catch (error: any) {
      logger.error('Failed to save config:', error);
      throw error;
    }
  }

  get(key: string): any {
    // Support nested keys like 'openai.apiKey'
    if (key.includes('.')) {
      const parts = key.split('.');
      let value: any = this.config;
      for (const part of parts) {
        if (value && typeof value === 'object' && part in value) {
          value = value[part];
        } else {
          return undefined;
        }
      }
      return value;
    }
    return (this.config as any)[key];
  }

  set(key: string, value: any): void {
    if (key.includes('.')) {
      const parts = key.split('.');
      if (parts.length === 2) {
        // Handle nested provider config like 'openai.apiKey'
        if (!(this.config as any)[parts[0]]) {
          (this.config as any)[parts[0]] = {};
        }
        (this.config as any)[parts[0]][parts[1]] = value;
      }
    } else {
      (this.config as any)[key] = value;
    }
  }

  getAll(): Config {
    return { ...this.config };
  }

  update(partialConfig: Partial<Config>): void {
    this.config = { ...this.config, ...partialConfig };
  }

  getConfigPath(): string {
    return CONFIG_FILE;
  }
}

export const configManager = new ConfigManager();
