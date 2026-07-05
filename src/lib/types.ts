export interface Event {
  id?: string;
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  description: string;
  tags: string[];
  status: "upcoming" | "past";
  createdAt?: string;
}

export type ArticleCategory = "beginner" | "intermediate" | "advanced" | "research";

export interface Article {
  id?: string;
  slug: string;
  category: ArticleCategory;
  title: string;
  excerpt: string;
  readTime: number;
  date: string; // Display date, e.g. "Jul 01, 2026"
  tags: string[];
  accent: string; // CSS class for accent styling (e.g. card-accent-orange)
  iconName: string; // Serialized Lucide icon name (e.g. "Brain", "Mic2")
  featured?: boolean;
  content: string; // Text/Markdown body content
  createdAt?: string;
}

export interface JoinRequest {
  id?: string;
  name: string;
  email: string;
  role: string;
  github?: string;
  linkedin?: string;
  bio: string;
  status: "pending" | "reviewed" | "approved";
  submittedAt: string;
}

export interface Subscriber {
  id?: string;
  email: string;
  subscribedAt: string;
}
