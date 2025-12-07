export type ViewState = 'home' | 'create-images' | 'text-to-video' | 'style-transfer' | 'chat';

export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
export type ImageSize = '1K' | '2K' | '4K';

export interface GeneratedContent {
  type: 'image' | 'video';
  url: string;
  prompt: string;
}

// Augment window for AI Studio helpers
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
}