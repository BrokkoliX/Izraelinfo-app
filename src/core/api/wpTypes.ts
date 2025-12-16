export type WpRendered = { rendered: string };

export type WpPost = {
  id: number;
  date: string;
  title: WpRendered;
  excerpt: WpRendered;
  content: WpRendered;
  link: string;
  categories: number[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
    author?: Array<{ name?: string }>;
  };
};

export type WpCategory = {
  id: number;
  name: string;
  parent: number;
  count: number;
};
