export type WpRendered = { rendered: string };

export type WpPost = {
  id: number;
  date: string;
  title: WpRendered;
  excerpt: WpRendered;
  content: WpRendered;
  link: string;
  categories: number[];
  author: number; // Author ID from WordPress
  sticky?: boolean;
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
    author?: Array<{ name?: string; code?: string; message?: string }>;
  };
};

export type WpCategory = {
  id: number;
  name: string;
  parent: number;
  count: number;
};

export type WpUser = {
  id: number;
  name: string;
  url?: string;
  description?: string;
  link?: string;
  slug?: string;
};
