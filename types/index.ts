export interface Product {
  id: string;
  name: string;
  brand: string;
  asin: string;
  category: string;
  price: number;
  rating: number;
  reviewCount?: number;
  image?: string;
  pros: string[];
  cons: string[];
  verdict: string;
  badge?: "Best Overall" | "Best Budget" | "Best Premium" | "Editor's Choice" | "Best Value";
}

export interface ReviewFrontmatter {
  title: string;
  description: string;
  category: string;
  slug: string;
  date: string;
  updatedDate?: string;
  author: string;
  products: Product[];
  winner?: string;
  keywords: string[];
  image?: string;
}

export interface BlogFrontmatter {
  title: string;
  description: string;
  category: string;
  slug: string;
  date: string;
  author: string;
  keywords: string[];
  image?: string;
  readTime?: number;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
  count?: number;
  commission: string;
}
