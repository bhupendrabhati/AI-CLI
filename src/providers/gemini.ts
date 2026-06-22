import { BaseProvider } from './base';
import { Message, AIResponse } from '../types';
import { GoogleGenerativeAI } from '@google/generative-ai';
import logger from '../utils/logger';

export class GeminiProvider extends BaseProvider {
  name = 'Gemini';
  private genAI: GoogleGenerativeAI;

  constructor(apiKey: string, model: string = 'gemini-pro') {
    super(apiKey, model);
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async chat(messages: Message[], context?: any): Promise<AIResponse> {
    try {
      const model = this.genAI.getGenerativeModel({ model: this.model });
      
      // Convert messages to Gemini format
      let prompt = '';
      for (const msg of messages) {
        if (msg.role === 'system') continue;
        prompt += `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
      }

      if (context?.projectContext) {
        prompt = `Project Context: ${context.projectContext.rootPath}\n\n${prompt}`;
      }

      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      return {
        content: text || '',
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0
        }
      };
    } catch (error) {
      logger.error('Gemini API error:', error);
      throw this.handleError(error);
    }
  }

  async generateCode(prompt: string, context?: any): Promise<AIResponse> {
    try {
      const model = this.genAI.getGenerativeModel({ model: this.model });
      
      let fullPrompt = `Generate clean, well-documented code based on the following requirements:\n\n${prompt}`;
      
      if (context?.projectContext) {
        fullPrompt = `Project Context: ${context.projectContext.rootPath}\n\n${fullPrompt}`;
      }

      const result = await model.generateContent(fullPrompt);
      const response = await result.response;
      const text = response.text();

      return {
        content: text || '',
        usage: {
          promptTokens: 0,
          completionTokens: 0,
          totalTokens: 0
        }
      };
    } catch (error) {
      logger.error('Gemini code generation error:', error);
      throw this.handleError(error);
    }
  }
}
