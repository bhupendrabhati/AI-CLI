// Type definitions for BHUPENDRA

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp?: Date;
}

export interface Session {
  id: string;
  name: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  projectPath?: string;
}

export interface ProviderConfig {
  apiKey: string;
  model: string;
  baseUrl?: string;
}

export interface AIResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface Provider {
  name: string;
  chat(messages: Message[], context?: any): Promise<AIResponse>;
  generateCode(prompt: string, context?: any): Promise<AIResponse>;
  isAvailable(): boolean;
}

export interface Command {
  name: string;
  description: string;
  execute(args: string[]): Promise<void>;
}

export interface Config {
  provider: string;
  apiKey: string;
  model: string;
  theme: 'light' | 'dark';
  autoSave: boolean;
  maxHistory: number;
}

export type SlashCommand = '/help' | '/about' | '/version' | '/cloud' | '/devops' | 
                           '/new' | '/save' | '/load' | '/clear' | '/exit' | '/quit';
