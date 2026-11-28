import type { Product } from "./product";
export interface Category {
  id: string | number;
  name: string;
  slug: string;
  image: string;
  description?: string;
  parentId?: string | number | null;
  isActive?: boolean;
}

export interface CategoryWithProducts extends Category {
  products?: Product[];
}