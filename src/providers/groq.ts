import { BaseProvider } from './base';
import { Message, AIResponse } from '../types';
import Groq from 'groq-sdk';
import logger from '../utils/logger';

export class GroqProvider extends BaseProvider {
  name = 'Groq';
  private groq: Groq;

  constructor(apiKey: string, model: string = 'openai/gpt-oss-20b') {
    super(apiKey, model);
    this.groq = new Groq({ apiKey: apiKey || '' });
  }

  isAvailable(): boolean {
    return !!this.apiKey;
  }

  async chat(messages: Message[], context?: any): Promise<AIResponse> {
    try {
      if (!this.apiKey) {
        throw new Error('Groq API key is not configured');
      }

      const completion = await this.groq.chat.completions.create({
        messages: messages.map(msg => ({
          role: msg.role,
          content: msg.content
        })),
        model: this.model,
        temperature: 0.7,
        max_tokens: 2000
      });

      return {
        content: completion.choices[0]?.message?.content || '',
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0
        }
      };
    } catch (error) {
      logger.error('Groq API error:', error);
      throw this.handleError(error);
    }
  }

  async generateCode(prompt: string, context?: any): Promise<AIResponse> {
    return this.chat([{ role: 'user', content: prompt }], context);
  }
}
