import { Provider, Message, AIResponse } from '../types';

export abstract class BaseProvider implements Provider {
  abstract name: string;
  protected apiKey: string;
  protected model: string;
  protected baseUrl?: string;

  constructor(apiKey: string, model: string, baseUrl?: string) {
    this.apiKey = apiKey;
    this.model = model;
    this.baseUrl = baseUrl;
  }

  abstract chat(messages: Message[], context?: any): Promise<AIResponse>;
  abstract generateCode(prompt: string, context?: any): Promise<AIResponse>;

  isAvailable(): boolean {
    return !!this.apiKey && this.apiKey.length > 0;
  }

  protected formatMessagesForAPI(messages: Message[]): any[] {
    return messages.map(msg => ({
      role: msg.role,
      content: msg.content
    }));
  }

  protected handleError(error: any): never {
    // Handle Groq/OpenAI SDK style errors (error.status directly on the error object)
    if (error.status) {
      const errorMessage = error.error?.message || error.message?.error?.message || error.message || 'Unknown error';
      throw new Error(`${error.status} ${typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage)}`);
    }
    // Handle axios-style errors (error.response)
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.error?.message || error.response.statusText || 'Unknown error';
      throw new Error(`API Error (${status}): ${message}`);
    }
    // Handle network errors (request was made but no response received)
    if (error.request) {
      throw new Error('Network error: No response received from API. Check your internet connection.');
    }
    // Handle generic Error objects
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    // Fallback
    throw new Error('An unexpected error occurred');
  }
}
