import { engine } from '../core/engine';
import chalk from 'chalk';
import inquirer from 'inquirer';
import logger from '../utils/logger';
import { formatResponse, formatTable } from '../utils/formatter';

export type AgentMode = 'chat' | 'code' | 'edit' | null;

export class ChatAgent {
  async start(): Promise<AgentMode> {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║      🤖 BHUPENDRA Chat Mode             ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  Type /help for commands | /code | /edit\n'));

    return this.loop();
  }

  private async loop(): Promise<AgentMode> {
    while (true) {
      try {
        const answer = await inquirer.prompt([
          {
            type: 'input',
            name: 'message',
            message: chalk.green('You:'),
            prefix: ''
          }
        ]);

        const input = answer.message.trim();
        if (!input) continue;

        // ── Mode switching commands ──
        if (input === '/code') {
          console.log(chalk.cyan('\n  🔄 Switching to Coding Agent...\n'));
          return 'code';
        }
        if (input === '/edit') {
          console.log(chalk.cyan('\n  🔄 Switching to File Editor...\n'));
          return 'edit';
        }

        // Exit commands
        if (input === '/exit' || input === '/quit') {
          console.log(chalk.yellow('\n  Goodbye! 👋\n'));
          return null;
        }

        // Slash commands
        if (input.startsWith('/')) {
          await this.handleCommand(input);
          continue;
        }

        // ── Process message with AI ──
        console.log(chalk.gray('\n  ⏳ BHUPENDRA is thinking...\n'));
        const response = await engine.processMessage(input);

        // Display formatted response with smart formatting
        console.log(chalk.cyan('BHUPENDRA:'));
        console.log('');
        console.log(formatResponse(response));
        console.log('');

      } catch (error) {
        logger.error('Chat error:', error);
        console.log(chalk.red('\n  ✗ An error occurred. Please try again.\n'));
      }
    }
  }

  private async handleCommand(command: string): Promise<void> {
    const [cmd, ...args] = command.split(' ');

    switch (cmd) {
      case '/help':
        this.showHelp();
        break;
      case '/about':
        this.showAbout();
        break;
      case '/version':
        this.showVersion();
        break;
      case '/cloud':
        this.showCloudInfo();
        break;
      case '/devops':
        this.showDevOpsInfo();
        break;
      default:
        await engine.executeCommand(cmd, args);
    }
  }

  private showHelp(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════════╗'));
    console.log(chalk.cyan('║           📚 Available Commands              ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════════╝'));
    const commands = [
      ['/help',    'Show this help message'],
      ['/about',   'About BHUPENDRA'],
      ['/version', 'Show version info'],
      ['/cloud',   'Cloud integration info'],
      ['/devops',  'DevOps tools info'],
      ['/code',    'Switch to Coding Agent'],
      ['/edit',    'Switch to File Editor'],
      ['/new',     'Create new session'],
      ['/save',    'Save current session'],
      ['/load',    'Load a session'],
      ['/clear',   'Clear messages'],
      ['/exit',    'Exit chat mode'],
    ];
    const table = formatTable(['Command', 'Description'], commands);
    console.log(`  ${table.replace(/\n/g, '\n  ')}`);
    console.log('');
  }

  private showAbout(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║        ℹ️  About BHUPENDRA               ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  BHUPENDRA is a powerful AI-powered CLI tool'));
    console.log(chalk.gray('  designed to assist developers with coding,'));
    console.log(chalk.gray('  debugging, and project management.\n'));
  }

  private showVersion(): void {
    const pkg = require('../../package.json');
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║        📦 Version Info                    ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray(`  BHUPENDRA   v${pkg.version}`));
    console.log(chalk.gray(`  Node.js     ${process.version}\n`));
  }

  private showCloudInfo(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║        ☁️  Cloud Integration             ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  Cloud features coming soon!'));
    console.log(chalk.gray('  Stay tuned for AWS, Azure, and GCP integrations.\n'));
  }

  private showDevOpsInfo(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║        🔧 DevOps Tools                    ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  DevOps automation features coming soon!'));
    console.log(chalk.gray('  CI/CD pipeline integration planned.\n'));
  }
}

export const chatAgent = new ChatAgent();
