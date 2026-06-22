import { describe, it, expect, beforeEach } from '@jest/globals';
import { Engine } from '../../src/core/engine';

describe('Engine', () => {
  let engine: Engine;

  beforeEach(() => {
    engine = new Engine();
  });

  it('should create an engine instance', () => {
    expect(engine).toBeDefined();
  });

  it('should return status object', () => {
    const status = engine.getStatus();
    expect(status).toHaveProperty('initialized');
    expect(status).toHaveProperty('activeSession');
    expect(status).toHaveProperty('provider');
  });

  it('should not be initialized by default', () => {
    const status = engine.getStatus();
    expect(status.initialized).toBe(false);
  });
});
