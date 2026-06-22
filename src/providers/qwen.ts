import { BaseProvider } from './base';
import { Message, AIResponse } from '../types';
import axios from 'axios';
import logger from '../utils/logger';

export class QwenProvider extends BaseProvider {
  name = 'Qwen';

  constructor(apiKey: string, model: string = 'qwen-max', baseUrl: string = 'https://dashscope.aliyuncs.com/api/v1') {
    super(apiKey, model, baseUrl);
  }

  async chat(messages: Message[], context?: any): Promise<AIResponse> {
    try {
      const formattedMessages = this.formatMessagesForAPI(messages);
      
      if (context?.projectContext) {
        const projectInfo = `\nCurrent Project: ${context.projectContext.rootPath}\n`;
        formattedMessages.unshift({
          role: 'system',
          content: `You are BHUPENDRA, an AI coding assistant. ${projectInfo}`
        });
      }

      const response = await axios.post(
        `${this.baseUrl}/services/aigc/text-generation/generation`,
        {
          model: this.model,
          input: { messages: formattedMessages },
          parameters: {
            result_format: 'message',
            temperature: 0.7,
            max_tokens: 2000
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const output = response.data.output;
      
      return {
        content: output.text || '',
        usage: output.usage ? {
          promptTokens: output.usage.input_tokens || 0,
          completionTokens: output.usage.output_tokens || 0,
          totalTokens: (output.usage.input_tokens || 0) + (output.usage.output_tokens || 0)
        } : undefined
      };
    } catch (error) {
      logger.error('Qwen API error:', error);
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

      const response = await axios.post(
        `${this.baseUrl}/services/aigc/text-generation/generation`,
        {
          model: this.model,
          input: { messages },
          parameters: {
            result_format: 'message',
            temperature: 0.3,
            max_tokens: 3000
          }
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const output = response.data.output;
      
      return {
        content: output.text || '',
        usage: output.usage ? {
          promptTokens: output.usage.input_tokens || 0,
          completionTokens: output.usage.output_tokens || 0,
          totalTokens: (output.usage.input_tokens || 0) + (output.usage.output_tokens || 0)
        } : undefined
      };
    } catch (error) {
      logger.error('Qwen code generation error:', error);
      throw this.handleError(error);
    }
  }
}
