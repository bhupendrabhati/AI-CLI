import { Command } from 'commander';
import { Message } from '../types';
import { chatAgent } from '../agents/chat';
import { codingAgent } from '../agents/coding';
import { fileEditorAgent } from '../agents/file-editor';
import { showStartupScreen } from './startup';
import { engine } from '../core/engine';
import { configManager } from '../utils/config';
import { providerFactory } from '../providers/provider-factory';
import chalk from 'chalk';
import logger from '../utils/logger';

export function setupCommands(program: Command): void {
  // Main command - starts interactive mode
  program
    .name('bb')
    .description('BHUPENDRA - AI-Powered Development Assistant')
    .version('1.0.0');

  // Chat command
  program
    .command('chat')
    .description('Start interactive chat mode')
    .action(async () => {
      showStartupScreen();
      await engine.initialize();
      await chatAgent.start();
    });

  // Code command
  program
    .command('code')
    .description('Start coding agent')
    .action(async () => {
      showStartupScreen();
      await engine.initialize();
      await codingAgent.start();
    });

  // Edit command
  program
    .command('edit [file]')
    .description('Edit a file with AI assistance')
    .action(async (file?: string) => {
      showStartupScreen();
      await engine.initialize();
      await fileEditorAgent.start();
    });

  // Config command
  program
    .command('config')
    .description('Manage configuration')
    .option('-s, --set <key=value>', 'Set a configuration value')
    .option('-g, --get <key>', 'Get a configuration value')
    .option('-l, --list', 'List all configuration')
    .action((options) => {
      if (options.list) {
        const config = configManager.getAll();
        console.log(chalk.cyan('\nCurrent Configuration:'));
        console.log(JSON.stringify(config, null, 2));
      } else if (options.get) {
        const value = configManager.get(options.get);
        console.log(chalk.cyan(`${options.get}:`), value);
      } else if (options.set) {
        const [key, value] = options.set.split('=');
        if (key && value) {
          configManager.set(key, value);
          configManager.saveConfig().then(() => {
            console.log(chalk.green(`✓ Set ${key} = ${value}`));
          }).catch(err => {
            console.error(chalk.red('Failed to save config:', err));
          });
        }
      }
    });

  // Provider command
  program
    .command('provider')
    .description('Manage AI providers')
    .option('-l, --list', 'List available providers')
    .option('-s, --set <name>', 'Set current provider')
    .option('-S, --status', 'Show provider status')
    .action((options) => {
      if (options.list) {
        const providers = providerFactory.getAvailableProviders();
        console.log(chalk.cyan('\nAvailable Providers:'));
        providers.forEach(p => console.log(`  - ${p}`));
      } else if (options.set) {
        const success = providerFactory.setProvider(options.set);
        if (success) {
          console.log(chalk.green(`✓ Switched to provider: ${options.set}`));
        } else {
          console.log(chalk.red(`✗ Provider '${options.set}' not available`));
        }
      } else if (options.status) {
        const status = providerFactory.getProviderStatus();
        console.log(chalk.cyan('\nProvider Status:'));
        console.log(JSON.stringify(status, null, 2));
      }
    });

  // Session command
  program
    .command('session')
    .description('Manage sessions')
    .option('-l, --list', 'List all sessions')
    .option('-d, --delete <id>', 'Delete a session')
    .action(async (options) => {
      if (options.list) {
        const { sessionManager } = await import('../core/session');
        const sessions = await sessionManager.listSessions();
        
        if (sessions.length === 0) {
          console.log(chalk.yellow('No sessions found'));
        } else {
          console.log(chalk.cyan('\nSessions:'));
          sessions.forEach((s: { id: string; name: string; messages: Message[] }) => {
            const current = sessionManager.getCurrentSession()?.id === s.id ? ' (active)' : '';
            console.log(`  ${s.id.substring(0, 8)}... - ${s.name} (${s.messages.length} messages)${current}`);
          });
        }
      } else if (options.delete) {
        const { sessionManager } = await import('../core/session');
        const deleted = await sessionManager.deleteSession(options.delete);
        if (deleted) {
          console.log(chalk.green('✓ Session deleted'));
        } else {
          console.log(chalk.red('✗ Session not found'));
        }
      }
    });

  // About command
  program
    .command('about')
    .description('About BHUPENDRA')
    .action(() => {
      console.log(chalk.cyan('\nℹ️  About BHUPENDRA'));
      console.log(chalk.gray('  BHUPENDRA is a powerful AI-powered CLI tool'));
      console.log(chalk.gray('  designed to assist developers with coding,'));
      console.log(chalk.gray('  debugging, and project management.'));
      console.log(chalk.gray('  Version: 1.0.0\n'));
    });
}
