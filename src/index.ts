#!/usr/bin/env node

import { Command } from 'commander';
import { setupCommands } from './cli/commands';
import { showStartupScreen } from './cli/startup';
import { engine } from './core/engine';
import { chatAgent } from './agents/chat';
import { codingAgent } from './agents/coding';
import { fileEditorAgent } from './agents/file-editor';
import type { AgentMode } from './agents/chat';
import logger from './utils/logger';
import chalk from 'chalk';

async function runMode(mode: AgentMode): Promise<AgentMode> {
  await engine.initialize();

  switch (mode) {
    case 'chat':
      return chatAgent.start();
    case 'code':
      return codingAgent.start();
    case 'edit':
      return fileEditorAgent.start();
    default:
      return null;
  }
}

async function main() {
  try {
    const program = new Command();

    // Setup all commands
    setupCommands(program);

    // If no command provided, start interactive mode
    const args = process.argv.slice(2);
    if (args.length === 0) {
      showStartupScreen();

      // ── Mode switching loop ──
      let nextMode: AgentMode = 'chat';
      while (nextMode !== null) {
        nextMode = await runMode(nextMode);
      }
    } else {
      // Parse provided command (bb code, bb edit, bb config, etc.)
      await program.parseAsync(process.argv);
    }
  } catch (error) {
    logger.error('Fatal error:', error);
    console.error(chalk.red('\n  ✗ Fatal error occurred'));
    process.exit(1);
  }
}

main();
