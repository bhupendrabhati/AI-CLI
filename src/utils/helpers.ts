import chalk from 'chalk';
import ora from 'ora';

export function showSpinner(text: string) {
  return ora({
    text,
    color: 'cyan'
  });
}

export function formatError(message: string): string {
  return chalk.red(`✖ Error: ${message}`);
}

export function formatSuccess(message: string): string {
  return chalk.green(`✔ ${message}`);
}

export function formatInfo(message: string): string {
  return chalk.blue(`ℹ ${message}`);
}

export function formatWarning(message: string): string {
  return chalk.yellow(`⚠ ${message}`);
}

export function clearScreen(): void {
  process.stdout.write('\x1Bc');
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}
