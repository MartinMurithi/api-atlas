export type AuthType = "apiKey" | "oauth" | "none" | "bearer";

export type Category =
  | "space"
  | "earth"
  | "creative"
  | "science"
  | "maps"
  | "games"
  | "knowledge"
  | "infrastructure"
  | "social"
  | "transport"
  | "audio";

export interface API {
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  category: Category;
  auth: AuthType;
  https: boolean;
  cors: boolean;
  url: string;
  docsUrl?: string;
}

export interface CategoryInfo {
  count: number | undefined;
  id: Category;
  name: string;
  description: string;
  icon: string;
  color: string;
}
