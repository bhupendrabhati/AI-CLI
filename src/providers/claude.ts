import { BaseProvider } from './base';
import { Message, AIResponse } from '../types';
import Anthropic from '@anthropic-ai/sdk';
import logger from '../utils/logger';

export class ClaudeProvider extends BaseProvider {
  name = 'Claude';
  private client: Anthropic;

  constructor(apiKey: string, model: string = 'claude-3-opus-20240229') {
    super(apiKey, model);
    this.client = new Anthropic({ apiKey });
  }

  async chat(messages: Message[], context?: any): Promise<AIResponse> {
    try {
      // Convert messages to Claude format
      const systemMessage = messages.find(m => m.role === 'system');
      const userMessages = messages.filter(m => m.role !== 'system');
      
      let systemPrompt = 'You are BHUPENDRA, an AI coding assistant.';
      
      if (context?.projectContext) {
        systemPrompt += `\nCurrent Project: ${context.projectContext.rootPath}`;
      }
      
      if (systemMessage) {
        systemPrompt += `\n${systemMessage.content}`;
      }

      const formattedMessages = userMessages.map(msg => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      }));

      const response = await (this.client as any).messages.create({
        model: this.model,
        max_tokens: 2000,
        system: systemPrompt,
        messages: formattedMessages as any
      });

      return {
        content: response.content[0].type === 'text' ? response.content[0].text : '',
        usage: {
          promptTokens: response.usage.input_tokens || 0,
          completionTokens: response.usage.output_tokens || 0,
          totalTokens: (response.usage.input_tokens || 0) + (response.usage.output_tokens || 0)
        }
      };
    } catch (error) {
      logger.error('Claude API error:', error);
      throw this.handleError(error);
    }
  }

  async generateCode(prompt: string, context?: any): Promise<AIResponse> {
    try {
      let systemPrompt = 'You are an expert code generator. Generate clean, well-documented code.';
      
      if (context?.projectContext) {
        systemPrompt += `\nProject Context: ${context.projectContext.rootPath}`;
      }

      const response = await (this.client as any).messages.create({
        model: this.model,
        max_tokens: 3000,
        system: systemPrompt,
        messages: [{ role: 'user', content: prompt }]
      });

      return {
        content: response.content[0].type === 'text' ? response.content[0].text : '',
        usage: {
          promptTokens: response.usage.input_tokens || 0,
          completionTokens: response.usage.output_tokens || 0,
          totalTokens: (response.usage.input_tokens || 0) + (response.usage.output_tokens || 0)
        }
      };
    } catch (error) {
      logger.error('Claude code generation error:', error);
      throw this.handleError(error);
    }
  }
}
