import { BaseProvider } from './base';
import { Message, AIResponse } from '../types';
import OpenAI from 'openai';
import logger from '../utils/logger';

export class OpenAIProvider extends BaseProvider {
  name = 'OpenAI';
  private client: OpenAI;

  constructor(apiKey: string, model: string = 'gpt-4') {
    super(apiKey, model);
    this.client = new OpenAI({ apiKey });
  }

  async chat(messages: Message[], context?: any): Promise<AIResponse> {
    try {
      const formattedMessages = this.formatMessagesForAPI(messages);
      
      // Add system message with context if available
      if (context?.projectContext) {
        const projectInfo = `\nCurrent Project: ${context.projectContext.rootPath}\n`;
        formattedMessages.unshift({
          role: 'system',
          content: `You are BHUPENDRA, an AI coding assistant. ${projectInfo}`
        });
      }

      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages: formattedMessages as any,
        temperature: 0.7,
        max_tokens: 2000
      });

      const choice = completion.choices[0];
      
      return {
        content: choice.message.content || '',
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0
        }
      };
    } catch (error) {
      logger.error('OpenAI API error:', error);
      throw this.handleError(error);
    }
  }

  async generateCode(prompt: string, context?: any): Promise<AIResponse> {
    try {
      const systemPrompt = `You are an expert code generator. Generate clean, well-documented code based on the following requirements.`;
      
      const messages = [
        { role: 'system' as const, content: systemPrompt },
        { role: 'user' as const, content: prompt }
      ];

      if (context?.projectContext) {
        messages[0].content += `\nProject Context: ${context.projectContext.rootPath}`;
      }

      const completion = await this.client.chat.completions.create({
        model: this.model,
        messages: messages as any,
        temperature: 0.3,
        max_tokens: 3000
      });

      const choice = completion.choices[0];
      
      return {
        content: choice.message.content || '',
        usage: {
          promptTokens: completion.usage?.prompt_tokens || 0,
          completionTokens: completion.usage?.completion_tokens || 0,
          totalTokens: completion.usage?.total_tokens || 0
        }
      };
    } catch (error) {
      logger.error('OpenAI code generation error:', error);
      throw this.handleError(error);
    }
  }
}
