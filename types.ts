
export interface Product {
  id: string;
  name: string;
  category: 'Machinery' | 'Tooling' | 'Accessories' | 'Consumables';
  description: string;
  image: string;
  specs: Record<string, string>;
}

export type Category = 'All' | 'Machinery' | 'Tooling' | 'Accessories' | 'Consumables';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
