import { describe, it, expect } from '@jest/globals';
import { sessionManager } from '../../src/core/session';
import { configManager } from '../../src/utils/config';

describe('Integration Tests', () => {
  it('should create and manage sessions', async () => {
    const session = sessionManager.createSession('Test Session');
    expect(session).toBeDefined();
    expect(session.name).toBe('Test Session');
    expect(session.messages).toEqual([]);
  });

  it('should add messages to session', () => {
    sessionManager.addMessage({
      role: 'user',
      content: 'Test message'
    });
    
    const session = sessionManager.getCurrentSession();
    expect(session).not.toBeNull();
    expect(session!.messages.length).toBeGreaterThan(0);
  });

  it('should manage configuration', () => {
    const config = configManager.getAll();
    expect(config).toHaveProperty('provider');
    expect(config).toHaveProperty('apiKey');
    expect(config).toHaveProperty('model');
  });
});
