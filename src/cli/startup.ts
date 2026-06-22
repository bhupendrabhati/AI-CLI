import chalk from 'chalk';

export const BANNER = `
██████╗ ██╗  ██╗██╗   ██╗██████╗ ███████╗███╗   ██╗██████╗ ██████╗  █████╗
██╔══██╗██║  ██║██║   ██║██╔══██╗██╔════╝████╗  ██║██╔══██╗██╔══██╗██╔══██╗
██████╔╝███████║██║   ██║██████╔╝█████╗  ██╔██╗ ██║██║  ██║██████╔╝███████║
██╔══██╗██╔══██║██║   ██║██╔═══╝ ██╔══╝  ██║╚██╗██║██║  ██║██╔══██╗██╔══██║
██████╔╝██║  ██║╚██████╔╝██║     ███████╗██║ ╚████║██████╔╝██║  ██║██║  ██║
╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝


      BHUPENDRA
`;

export function showStartupScreen(): void {
  console.log(chalk.cyan(BANNER));
  console.log(chalk.gray('  AI-Powered Development Assistant'));
  console.log(chalk.gray('  Type /help for available commands\n'));
}
