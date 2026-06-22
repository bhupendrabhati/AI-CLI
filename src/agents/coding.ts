import { engine } from '../core/engine';
import chalk from 'chalk';
import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import logger from '../utils/logger';
import { formatResponse, formatTable } from '../utils/formatter';
import type { AgentMode } from './chat';

export class CodingAgent {
  async start(): Promise<AgentMode> {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║      💻 BHUPENDRA Coding Agent           ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  Describe what you want to build or fix'));
    console.log(chalk.gray('  /chat → Chat Mode | /edit → File Editor | /exit\n'));

    return this.loop();
  }

  private async loop(): Promise<AgentMode> {
    while (true) {
      try {
        const answer = await inquirer.prompt([
          {
            type: 'input',
            name: 'prompt',
            message: chalk.green('Coding Task:'),
            prefix: ''
          }
        ]);

        const input = answer.prompt.trim();
        if (!input) continue;

        // ── Mode switching ──
        if (input === '/chat') {
          console.log(chalk.cyan('\n  🔄 Switching to Chat Mode...\n'));
          return 'chat';
        }
        if (input === '/edit') {
          console.log(chalk.cyan('\n  🔄 Switching to File Editor...\n'));
          return 'edit';
        }

        // Exit
        if (input === '/exit' || input === '/quit') {
          console.log(chalk.yellow('\n  Goodbye! 👋\n'));
          return null;
        }

        // Help
        if (input === '/help') {
          this.showHelp();
          continue;
        }

        // ── Generate code ──
        console.log(chalk.gray('\n  ⏳ Generating code...\n'));
        const code = await engine.generateCode(input);

        // Display formatted code
        console.log(chalk.cyan('Generated Code:'));
        console.log('');
        const formatted = formatResponse(`\`\`\`\n${code}\n\`\`\``);
        console.log(formatted);
        console.log('');

        // Ask if user wants to save
        const saveAnswer = await inquirer.prompt([
          {
            type: 'confirm',
            name: 'save',
            message: 'Save this code to a file?',
            default: false
          }
        ]);

        if (saveAnswer.save) {
          await this.saveCode(code);
        }

        console.log('');

      } catch (error) {
        logger.error('Coding agent error:', error);
        console.log(chalk.red('\n  ✗ An error occurred. Please try again.\n'));
      }
    }
  }

  private showHelp(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════════╗'));
    console.log(chalk.cyan('║        📚 Coding Agent Commands             ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════════╝'));
    const cmds = [
      ['/chat',     'Switch to Chat Mode'],
      ['/edit',     'Switch to File Editor'],
      ['/exit',     'Exit'],
      ['/help',     'Show this help'],
    ];
    const table = formatTable(['Command', 'Description'], cmds);
    console.log(`  ${table.replace(/\n/g, '\n  ')}`);
    console.log('');
  }

  private async saveCode(code: string): Promise<void> {
    try {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'filename',
          message: 'Filename:',
          default: 'generated_code.txt'
        },
        {
          type: 'input',
          name: 'directory',
          message: 'Directory (default: current):',
          default: '.'
        }
      ]);

      const fullPath = path.resolve(answers.directory, answers.filename);

      // Create parent directories if needed
      await fs.ensureDir(path.dirname(fullPath));
      await fs.writeFile(fullPath, code, 'utf-8');

      console.log(chalk.green(`\n  ✓ Code saved to: ${fullPath}\n`));
    } catch (error) {
      logger.error('Failed to save code:', error);
      console.log(chalk.red('\n  ✗ Failed to save code\n'));
    }
  }
}

export const codingAgent = new CodingAgent();
