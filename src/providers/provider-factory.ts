import { Provider } from '../types';
import { configManager } from '../utils/config';
import { OpenAIProvider } from './openai';
import { QwenProvider } from './qwen';
import { GeminiProvider } from './gemini';
import { ClaudeProvider } from './claude';
import { GroqProvider } from './groq';
import logger from '../utils/logger';

export class ProviderFactory {
  private providers: Map<string, Provider> = new Map();
  private currentProviderName: string;

  constructor() {
    this.currentProviderName = configManager.get('provider');
    this.initializeProviders();
  }

  private initializeProviders(): void {
    // Initialize all available providers
    this.providers.set('openai', new OpenAIProvider(
      configManager.get('openai.apiKey') || configManager.get('apiKey'),
      configManager.get('openai.model')
    ));
    
    this.providers.set('qwen', new QwenProvider(
      configManager.get('qwen.apiKey'),
      configManager.get('qwen.model')
    ));
    
    this.providers.set('gemini', new GeminiProvider(
      configManager.get('gemini.apiKey'),
      configManager.get('gemini.model')
    ));
    
    this.providers.set('claude', new ClaudeProvider(
      configManager.get('claude.apiKey'),
      configManager.get('claude.model')
    ));
    
    // For Groq, check both top-level apiKey and nested groq.apiKey
    const groqApiKey = configManager.get('groq.apiKey') || configManager.get('apiKey');
    const groqModel = configManager.get('groq.model') || configManager.get('model') || 'openai/gpt-oss-20b';

    this.providers.set('groq', new GroqProvider(
      groqApiKey,
      groqModel
    ));

    logger.info(`Initialized ${this.providers.size} AI providers`);
  }

  getCurrentProvider(): Provider {
    const provider = this.providers.get(this.currentProviderName);
    
    if (!provider) {
      logger.warn(`Provider '${this.currentProviderName}' not found, falling back to OpenAI`);
      return this.providers.get('openai')!;
    }
    
    return provider;
  }

  setProvider(providerName: string): boolean {
    if (this.providers.has(providerName)) {
      this.currentProviderName = providerName;
      configManager.set('provider', providerName);
      configManager.saveConfig().catch(err => 
        logger.error('Failed to save provider config:', err)
      );
      logger.info(`Switched to provider: ${providerName}`);
      return true;
    }
    
    logger.error(`Provider '${providerName}' not available`);
    return false;
  }

  getAvailableProviders(): string[] {
    return Array.from(this.providers.keys());
  }

  getProviderStatus(): object {
    const status: any = {};
    
    for (const [name, provider] of this.providers) {
      status[name] = {
        available: provider.isAvailable(),
        name: provider.name
      };
    }
    
    return {
      current: this.currentProviderName,
      providers: status
    };
  }
}

export const providerFactory = new ProviderFactory();
