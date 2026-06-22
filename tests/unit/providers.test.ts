import { describe, it, expect } from '@jest/globals';
import { providerFactory } from '../../src/providers/provider-factory';

describe('Provider Factory', () => {
  it('should have available providers', () => {
    const providers = providerFactory.getAvailableProviders();
    expect(providers).toContain('openai');
    expect(providers).toContain('qwen');
    expect(providers).toContain('gemini');
    expect(providers).toContain('claude');
  });

  it('should return current provider', () => {
    const provider = providerFactory.getCurrentProvider();
    expect(provider).toBeDefined();
    expect(provider.name).toBeDefined();
  });

  it('should get provider status', () => {
    const status = providerFactory.getProviderStatus();
    expect(status).toHaveProperty('current');
    expect(status).toHaveProperty('providers');
  });
});
