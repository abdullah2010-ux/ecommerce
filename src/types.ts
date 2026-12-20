export type ProductCategory =
  | 'women'
  | 'men'
  | 'accessories'
  | 'fragrances'
  | 'suits'
  | 'shirts'
  | 'trousers'
  | 'shoes'
  | 'qamees';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  sequence?: number;
  name: string;
  category: ProductCategory;
  subcategory?: string;
  price: number;
  description: string;
  details: string[];
  fabric: string;
  fit: string;
  images: string[];
  sizes: string[];
  colors: ProductColor[];
  isNew?: boolean;
  isBestSeller?: boolean;
  rating?: number;
  has3DModel?: boolean;
}

export interface CartItem {
  id: string; // composite key e.g. `${product.id}-${selectedSize}-${selectedColor.name}`
  product: Product;
  selectedSize: string;
  selectedColor: ProductColor;
  quantity: number;
}

export interface ShopFilters {
  category: string;
  searchQuery: string;
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest';
}

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  taggedProductIds: string[];
}
