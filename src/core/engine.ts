import { Message, AIResponse } from '../types';
import { sessionManager } from './session';
import { contextManager } from './context';
import { providerFactory } from '../providers/provider-factory';
import logger from '../utils/logger';
import chalk from 'chalk';

export class Engine {
  private isInitialized: boolean = false;

  async initialize(): Promise<void> {
    try {
      logger.info('Initializing BHUPENDRA engine...');
      
      // Initialize provider
      const provider = providerFactory.getCurrentProvider();
      
      if (!provider.isAvailable()) {
        console.warn(chalk.yellow(`\n⚠  Provider '${provider.name}' is not configured.`));
        console.warn(chalk.yellow('   Run: bb config --list to see your configuration'));
        console.warn(chalk.yellow('   Run: bb provider --list to see available providers'));
        console.warn(chalk.yellow('   Run: bb provider --set <name> to switch providers\n'));
        logger.warn(`Provider '${provider.name}' not fully configured`);
      }
      
      this.isInitialized = true;
      logger.info('BHUPENDRA engine initialized successfully');
    } catch (error) {
      logger.error('Failed to initialize engine:', error);
      throw error;
    }
  }

  async processMessage(content: string): Promise<string> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    try {
      // Add user message to session
      sessionManager.addMessage({
        role: 'user',
        content
      });

      // Get current session messages
      const session = sessionManager.getCurrentSession();
      if (!session) {
        throw new Error('No active session');
      }

      // Get project context if available
      const projectContext = contextManager.getCurrentProject();

      // Inject current date/time as context so the AI can answer time-related questions accurately
      const now = new Date();
      const utcOffset = -now.getTimezoneOffset();
      const offsetHours = Math.floor(Math.abs(utcOffset) / 60);
      const offsetMins = Math.abs(utcOffset) % 60;
      const offsetStr = `UTC${utcOffset >= 0 ? '+' : '-'}${String(offsetHours).padStart(2, '0')}:${String(offsetMins).padStart(2, '0')}`;
      const timeContext: Message = {
        role: 'system',
        content: `Current date and time: ${now.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short' })}. Today is ${now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}. My timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone} (${offsetStr}). Use this information to give accurate time-related answers. Never mention that you 'don't have live clock data' or 'can't access the current time' — you DO have the current time right here.`
      };

      // Prepend time context without saving to session
      const augmentedMessages = [timeContext, ...session.messages];

      // Process with AI provider
      const provider = providerFactory.getCurrentProvider();
      const response = await provider.chat(augmentedMessages, {
        projectContext
      });

      // Add assistant response to session
      sessionManager.addMessage({
        role: 'assistant',
        content: response.content
      });

      return response.content;
    } catch (error) {
      logger.error('Error processing message:', error);
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      // Clean up common error patterns for better readability
      if (errorMsg.includes('401')) {
        return chalk.red(`\n✗ API Authentication failed (401). Your API key for '${providerFactory.getCurrentProvider().name}' is invalid.\n  Run: bb config --set apiKey=your_key_here`);
      }
      if (errorMsg.includes('429') || errorMsg.includes('rate limit') || errorMsg.toLowerCase().includes('rate_limit')) {
        return chalk.yellow('\n⚠  Rate limit exceeded. Please wait a moment and try again.');
      }
      if (errorMsg.includes('Network error')) {
        return chalk.red(`\n✗ ${errorMsg}`);
      }
      return chalk.red(`\n✗ ${errorMsg}`);
    }
  }

  async generateCode(prompt: string): Promise<string> {
    try {
      const provider = providerFactory.getCurrentProvider();
      const response = await provider.generateCode(prompt, {
        projectContext: contextManager.getCurrentProject()
      });

      return response.content;
    } catch (error) {
      logger.error('Error generating code:', error);
      throw error;
    }
  }

  async executeCommand(command: string, args: string[]): Promise<void> {
    logger.info(`Executing command: ${command}`, { args });
    
    switch (command) {
      case '/new':
        sessionManager.createSession(args[0]);
        console.log(chalk.green('New session created'));
        break;
        
      case '/save':
        const session = sessionManager.getCurrentSession();
        if (session) {
          await sessionManager.saveSession(session);
          console.log(chalk.green('Session saved'));
        }
        break;
        
      case '/load':
        if (args[0]) {
          const loaded = await sessionManager.loadSession(args[0]);
          if (loaded) {
            console.log(chalk.green(`Session loaded: ${loaded.name}`));
          } else {
            console.log(chalk.red('Session not found'));
          }
        }
        break;
        
      case '/clear':
        sessionManager.clearMessages();
        console.log(chalk.green('Messages cleared'));
        break;
        
      default:
        console.log(chalk.yellow(`Unknown command: ${command}`));
    }
  }

  getStatus(): { initialized: boolean; activeSession: string | null; messageCount: number; projectLoaded: boolean; provider: string; providerAvailable: boolean } {
    const session = sessionManager.getCurrentSession();
    const project = contextManager.getCurrentProject();
    const provider = providerFactory.getCurrentProvider();

    return {
      initialized: this.isInitialized,
      activeSession: session?.name || null,
      messageCount: session?.messages.length || 0,
      projectLoaded: !!project,
      provider: provider.name,
      providerAvailable: provider.isAvailable()
    };
  }
}

export const engine = new Engine();
