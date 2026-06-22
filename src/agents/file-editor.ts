import chalk from 'chalk';
import inquirer from 'inquirer';
import fs from 'fs-extra';
import path from 'path';
import logger from '../utils/logger';
import { formatTable } from '../utils/formatter';
import type { AgentMode } from './chat';

export class FileEditorAgent {
  async start(): Promise<AgentMode> {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════╗'));
    console.log(chalk.cyan('║      📝 BHUPENDRA File Editor            ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════╝'));
    console.log(chalk.gray('  Edit files with AI assistance'));
    console.log(chalk.gray('  /chat → Chat Mode | /code → Coding Agent | /exit\n'));

    return this.loop();
  }

  private async loop(): Promise<AgentMode> {
    while (true) {
      try {
        const answer = await inquirer.prompt([
          {
            type: 'input',
            name: 'filepath',
            message: chalk.green('File path:'),
            prefix: ''
          }
        ]);

        const filepath = answer.filepath.trim();
        if (!filepath) continue;

        // ── Mode switching ──
        if (filepath === '/chat') {
          console.log(chalk.cyan('\n  🔄 Switching to Chat Mode...\n'));
          return 'chat';
        }
        if (filepath === '/code') {
          console.log(chalk.cyan('\n  🔄 Switching to Coding Agent...\n'));
          return 'code';
        }

        // Exit
        if (filepath === '/exit' || filepath === '/quit') {
          console.log(chalk.yellow('\n  Goodbye! 👋\n'));
          return null;
        }

        // Help
        if (filepath === '/help') {
          this.showHelp();
          continue;
        }

        // Check if file exists
        const exists = await fs.pathExists(filepath);
        if (!exists) {
          console.log(chalk.yellow(`\n  ⚠ File not found: ${filepath}\n`));

          const createAnswer = await inquirer.prompt([
            {
              type: 'confirm',
              name: 'create',
              message: 'Create new file?',
              default: false
            }
          ]);

          if (!createAnswer.create) continue;
        }

        // Read or create file
        let content = '';
        if (exists) {
          content = await fs.readFile(filepath, 'utf-8');
        }

        console.log(chalk.cyan('\n  Current content:'));
        console.log(chalk.gray(content || '  (empty file)'));

        const editAnswer = await inquirer.prompt([
          {
            type: 'editor',
            name: 'newContent',
            message: 'Edit file content:',
            default: content
          }
        ]);

        // Save file — ensure parent directories exist
        await fs.ensureDir(path.dirname(path.resolve(filepath)));
        await fs.writeFile(filepath, editAnswer.newContent, 'utf-8');
        console.log(chalk.green(`\n  ✓ File saved: ${filepath}\n`));

      } catch (error) {
        logger.error('File editor error:', error);
        console.log(chalk.red('\n  ✗ An error occurred. Please try again.\n'));
      }
    }
  }

  private showHelp(): void {
    console.log(chalk.cyan('\n╔══════════════════════════════════════════════╗'));
    console.log(chalk.cyan('║      📚 File Editor Commands                ║'));
    console.log(chalk.cyan('╚══════════════════════════════════════════════╝'));
    const cmds = [
      ['/chat',     'Switch to Chat Mode'],
      ['/code',     'Switch to Coding Agent'],
      ['/exit',     'Exit'],
      ['/help',     'Show this help'],
    ];
    const table = formatTable(['Command', 'Description'], cmds);
    console.log(`  ${table.replace(/\n/g, '\n  ')}`);
    console.log('');
  }
}

export const fileEditorAgent = new FileEditorAgent();
