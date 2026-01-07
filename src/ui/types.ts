export interface Archive {
  id: string;
  title: string;
  code: string;
  memo: string;
  createdAt: string;
  updatedAt: string;
}

export interface MermaidTheme {
  name: string;
  id: string;
  config: any;
}

export type Tab = 'editor' | 'archives';
export type InsertType = 'svg' | 'image';
