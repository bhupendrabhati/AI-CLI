import { describe, it, expect, beforeEach } from '@jest/globals';
import { Command } from 'commander';
import { setupCommands } from '../../src/cli/commands';

describe('CLI Commands', () => {
  let program: Command;

  beforeEach(() => {
    program = new Command();
    setupCommands(program);
  });

  it('should have chat command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('chat');
  });

  it('should have code command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('code');
  });

  it('should have edit command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('edit');
  });

  it('should have config command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('config');
  });

  it('should have provider command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('provider');
  });

  it('should have session command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('session');
  });

  it('should have about command', () => {
    const commands = program.commands.map(cmd => cmd.name());
    expect(commands).toContain('about');
  });
});
