
export type Category = 'Caps' | 'Shoes';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  condition: string; // e.g., "9/10"
  image: string;
  description: string;
}

export interface Review {
  id: string;
  user: string;
  comment: string;
  rating: number;
}
