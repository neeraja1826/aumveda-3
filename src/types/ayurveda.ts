export interface Product {
  id: number;
  name: string;
  sanskritName?: string;
  category: 'Adaptogens' | 'Dosha Balancers' | 'Skincare' | 'Herbal Teas' | 'Wellness Kits' | 'Digestive';
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  tag?: string | null;
  image: string;
  dosha: 'Vata' | 'Pitta' | 'Kapha' | 'Tridoshic' | 'Vata-Pitta' | 'Pitta-Kapha';
  shortDesc: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  usage: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  readTime: string;
  category: string;
  image: string;
  publishedDate: string;
}

export interface Ingredient {
  name: string;
  sanskritName: string;
  benefit: string;
  description: string;
  fullDetails: string;
  rasayana: string;
  doshaImpact: string;
  image: string;
}
