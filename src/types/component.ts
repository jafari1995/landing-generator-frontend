export interface Component {
  _id: string;
  name: string;
  description: string;
  html: string;
  css: string;
  category: string;
  tags: string[];
  thumbnail?: string;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}
