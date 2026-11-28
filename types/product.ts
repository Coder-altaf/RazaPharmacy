export interface Product {
  id: string | number;
  name: string;
  slug: string;
  brand: string;
  category: string;
  price: number;
  originalPrice: number;
  discount?: number;
  image: string;
  images?: string[];
  description?: string;
  rating?: number;
  reviewCount?: number;
  stock?: number;
  prescriptionRequired?: boolean;
  featured?: boolean;
  isNew?: boolean;
}

export interface ProductFilter {
  category?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: string;
}