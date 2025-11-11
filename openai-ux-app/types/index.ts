export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface Event {
  id: string;
  type: 'client' | 'server';
  event: string;
  timestamp: Date;
  data: Record<string, unknown>;
}

export interface ConversationConfig {
  model: string;
  temperature: number;
  maxTokens: number;
  voice: string;
}
