export interface Template {
  _id: string;
  name: string;
  description: string;
  html: string;
  css: string;
  thumbnail?: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}
