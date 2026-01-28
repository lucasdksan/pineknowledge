
export enum AppMode {
  TRAIN = 'TRAIN',
  CHAT = 'CHAT'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface KnowledgeDocument {
  id: string;
  name: string;
  size: string;
  status: 'indexed' | 'processing' | 'error';
  uploadedAt: Date;
}

export interface GeminiConfig {
  apiKey: string;
}
