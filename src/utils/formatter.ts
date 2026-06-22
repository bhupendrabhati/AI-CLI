import chalk from 'chalk';
import { copyToClipboard } from './clipboard';

// ── Language display names & colors ──────────────────────────
const LANG_MAP: Record<string, { label: string; color: (s: string) => string }> = {
  js:           { label: 'JavaScript',     color: chalk.yellow },
  javascript:   { label: 'JavaScript',     color: chalk.yellow },
  ts:           { label: 'TypeScript',     color: chalk.blue },
  typescript:   { label: 'TypeScript',     color: chalk.blue },
  py:           { label: 'Python',         color: chalk.green },
  python:       { label: 'Python',         color: chalk.green },
  go:           { label: 'Go',             color: chalk.cyan },
  golang:       { label: 'Go',             color: chalk.cyan },
  rs:           { label: 'Rust',           color: chalk.magenta },
  rust:         { label: 'Rust',           color: chalk.magenta },
  java:         { label: 'Java',           color: chalk.red },
  cpp:          { label: 'C++',            color: chalk.magenta },
  c:            { label: 'C',              color: chalk.blue },
  cs:           { label: 'C#',             color: chalk.green },
  ruby:         { label: 'Ruby',           color: chalk.red },
  rb:           { label: 'Ruby',           color: chalk.red },
  php:          { label: 'PHP',            color: chalk.magenta },
  swift:        { label: 'Swift',          color: chalk.red },
  kotlin:       { label: 'Kotlin',         color: chalk.magenta },
  sh:           { label: 'Shell',          color: chalk.green },
  bash:         { label: 'Bash',           color: chalk.green },
  zsh:          { label: 'Zsh',            color: chalk.green },
  powershell:   { label: 'PowerShell',     color: chalk.cyan },
  ps:           { label: 'PowerShell',     color: chalk.cyan },
  html:         { label: 'HTML',           color: chalk.red },
  css:          { label: 'CSS',            color: chalk.blue },
  json:         { label: 'JSON',           color: chalk.yellow },
  xml:          { label: 'XML',            color: chalk.gray },
  yaml:         { label: 'YAML',           color: chalk.cyan },
  yml:          { label: 'YAML',           color: chalk.cyan },
  md:           { label: 'Markdown',       color: chalk.white },
  markdown:     { label: 'Markdown',       color: chalk.white },
  sql:          { label: 'SQL',            color: chalk.cyan },
  dockerfile:   { label: 'Dockerfile',     color: chalk.blue },
  diff:         { label: 'Diff',           color: chalk.green },
  text:         { label: 'Text',           color: chalk.gray },
};

function getLangInfo(lang: string): { label: string; color: (s: string) => string } {
  const key = lang.trim().toLowerCase();
  return LANG_MAP[key] || { label: lang || 'Code', color: chalk.white };
}

// ── Simple syntax highlighting (token-based, safe for all langs) ──
// Uses chalk to color common patterns. This is intentionally basic to
// avoid pulling in a full syntax-highlighting library for a CLI tool.
function highlightLine(line: string): string {
  // Comments (// or #)
  if (/^\s*(\/\/|#|--|%|;)/.test(line)) return chalk.gray(line);

  let result = line;

  // Strings (double quoted)
  result = result.replace(/(["'`])(?:(?!\1|\\).|\\.)*\1/g, (m) => chalk.green(m));

  // Numbers
  result = result.replace(/\b(\d+\.?\d*)\b/g, (m) => chalk.yellow(m));

  // Common keywords
  const keywords = /\b(function|const|let|var|if|else|for|while|return|import|export|from|class|extends|new|this|async|await|try|catch|throw|def|class|import|print|int|float|str|bool|None|True|False|and|or|not|in|is|lambda|with|as|pass|break|continue|elif|except|finally|raise|yield|declare|type|interface|enum|module|package|public|private|protected|static|readonly|abstract|implements|typeof|keyof|never|any|void)\b/g;
  result = result.replace(keywords, (m) => chalk.cyan(m));

  return result;
}

// ── Draw a box with top/bottom borders ──
function drawBox(lines: string[], topLabel: string, labelColor: (s: string) => string, width: number): string {
  const topBorder = `┌── ${labelColor(topLabel)} ${'─'.repeat(Math.max(0, width - topLabel.length - 6))}┐`;
  const bottomBorder = `└${'─'.repeat(width - 2)}┘`;

  const contentLines = lines.map((line) => {
    // Truncate or pad to fit width (accounting for ANSI codes)
    const plainLen = line.replace(/\u001b\[\d+m/g, '').length;
    const padding = Math.max(0, width - 3 - plainLen);
    return `│ ${line}${' '.repeat(padding)}│`;
  });

  return [topBorder, ...contentLines, bottomBorder].join('\n');
}

// ── Detect all code blocks in text and split ──
interface CodeBlock {
  lang: string;
  code: string;
}

interface TextSegment {
  type: 'text' | 'code';
  content: string;
  block?: CodeBlock;
}

function parseResponse(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const regex = /```(\w*)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    // Text before this code block
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: text.slice(lastIndex, match.index).trim(),
      });
    }

    const lang = match[1] || 'text';
    const code = match[2].trim();

    segments.push({
      type: 'code',
      content: '',
      block: { lang, code },
    });

    lastIndex = match.index + match[0].length;
  }

  // Remaining text after last code block
  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      content: text.slice(lastIndex).trim(),
    });
  }

  return segments;
}

// ── Format a code block into a styled box ──
function formatCodeBlock(block: CodeBlock, terminalWidth: number): string {
  const { label, color } = getLangInfo(block.lang);
  const codeLines = block.code.split('\n');

  // Highlight each line
  const highlightedLines = codeLines.map((line) => highlightLine(line));

  // Determine box width (terminal width minus margins)
  const boxWidth = Math.min(Math.max(terminalWidth - 4, 40), 120);

  // Draw the box
  const box = drawBox(highlightedLines, `📄 ${label}`, color, boxWidth);

  // Auto-copy to clipboard
  let clipboardMsg = '';
  if (copyToClipboard(block.code)) {
    clipboardMsg = chalk.gray(`  📋 Copied to clipboard`);
  }

  return `${box}\n${clipboardMsg}`;
}

// ── Smart text wrapping: wraps paragraphs but preserves tables & preformatted blocks ──
function wrapText(text: string, maxWidth: number): string {
  const lines = text.split('\n');
  const result: string[] = [];

  for (const line of lines) {
    const trimmed = line.trimEnd();

    // Preserve table rows, separators, bullet lists, numbered lists, and horizontal rules
    if (
      /^\s*\|/.test(trimmed) ||
      /^\s*[-*+]\s/.test(trimmed) ||
      /^\s*\d+\.\s/.test(trimmed) ||
      /^\s*[-]{3,}\s*$/.test(trimmed) ||
      /^\s*#/.test(trimmed) ||
      /^```/.test(trimmed) ||
      trimmed.startsWith('---') ||
      trimmed.length === 0
    ) {
      result.push(trimmed);
      continue;
    }

    // Word-wrap long lines
    if (trimmed.length <= maxWidth) {
      result.push(trimmed);
    } else {
      const words = trimmed.split(' ');
      let wrapped = '';
      for (const word of words) {
        if ((wrapped + ' ' + word).trim().length > maxWidth) {
          if (wrapped.trim()) result.push(wrapped.trim());
          wrapped = word;
        } else {
          wrapped += (wrapped ? ' ' : '') + word;
        }
      }
      if (wrapped.trim()) result.push(wrapped.trim());
    }
  }

  return result.join('\n');
}

// ── Format a full AI response ──
export function formatResponse(text: string): string {
  const terminalWidth = process.stdout.columns || 80;
  const segments = parseResponse(text);

  if (segments.length === 0) return text;

  const wrapWidth = Math.min(terminalWidth - 2, 100);

  const formatted = segments.map((seg) => {
    if (seg.type === 'code' && seg.block) {
      return formatCodeBlock(seg.block, terminalWidth);
    }
    // Regular text — smart wrap (preserves tables, lists, headings)
    return wrapText(seg.content, wrapWidth);
  });

  return formatted.join('\n\n');
}

// ── Format a log table ──
export function formatTable(headers: string[], rows: string[][]): string {
  if (rows.length === 0) return '';

  // Calculate column widths
  const colWidths = headers.map((h, i) => {
    const maxData = rows.reduce((max, r) => Math.max(max, (r[i] || '').length), 0);
    return Math.max(h.length, maxData) + 2;
  });

  const totalWidth = colWidths.reduce((a, b) => a + b + 3) + 1;

  // Header row
  const headerLine = `┌${colWidths.map((w) => '─'.repeat(w + 2)).join('┬')}┐`;
  const headerRow = `│${headers.map((h, i) => ` ${chalk.bold(h)}${' '.repeat(colWidths[i] - h.length + 1)}`).join('│')}│`;
  const separator = `├${colWidths.map((w) => '─'.repeat(w + 2)).join('┼')}┤`;

  // Data rows
  const dataRows = rows.map(
    (row) => `│${row.map((cell, i) => ` ${cell}${' '.repeat(colWidths[i] - cell.length + 1)}`).join('│')}│`
  );

  const bottom = `└${colWidths.map((w) => '─'.repeat(w + 2)).join('┴')}┘`;

  return [headerLine, headerRow, separator, ...dataRows, bottom].join('\n');
}

// ── Format a simple info card ──
export function formatCard(title: string, lines: { label: string; value: string }[]): string {
  const termWidth = Math.min(process.stdout.columns || 80, 80);
  const maxLabelLen = Math.max(...lines.map((l) => l.label.length));
  const valueWidth = termWidth - maxLabelLen - 7;

  const contentLines = lines.map((l) => {
    const label = chalk.cyan(l.label.padEnd(maxLabelLen));
    return `  ${label}  ${l.value}`;
  });

  const topBorder = `┌${'─'.repeat(termWidth - 2)}┐`;
  const titleLine = `│ ${chalk.bold(title)}${' '.repeat(termWidth - title.length - 4)}│`;
  const separator = `├${'─'.repeat(termWidth - 2)}┤`;
  const bottomBorder = `└${'─'.repeat(termWidth - 2)}┘`;

  return [topBorder, titleLine, separator, ...contentLines, bottomBorder].join('\n');
}
