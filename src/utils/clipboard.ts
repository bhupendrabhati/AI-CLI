import { execSync } from 'child_process';

/**
 * Copy text to system clipboard.
 * Supports macOS (pbcopy), Windows (clip), and Linux (xclip/xsel).
 */
export function copyToClipboard(text: string): boolean {
  try {
    const platform = process.platform;

    if (platform === 'darwin') {
      execSync('pbcopy', { input: text });
      return true;
    }

    if (platform === 'win32') {
      execSync('clip', { input: text });
      return true;
    }

    // Linux — try xclip first, then xsel
    try {
      execSync('which xclip', { stdio: 'ignore' });
      execSync('xclip -selection clipboard', { input: text });
      return true;
    } catch {
      execSync('which xsel', { stdio: 'ignore' });
      execSync('xsel --clipboard --input', { input: text });
      return true;
    }
  } catch {
    return false;
  }
}
