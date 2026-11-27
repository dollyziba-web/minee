export type CategoryType = 
  | 'ALL'
  | 'CLOTHING'
  | 'DRESSES'
  | 'TOPS'
  | 'TWO-PIECE SETS'
  | 'CORPORATE WEAR'
  | 'HANDBAGS'
  | 'SHOES'
  | 'ACCESSORIES';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: CategoryType;
  subCategory?: string;
  price: number; // in Naira (₦)
  priceFormatted: string; // e.g. "₦185,000"
  image: string;
  hoverImage?: string;
  description: string;
  fabricDetails: string;
  stylingNotes: string;
  sizes: string[]; // e.g. ["UK 8 / S", "UK 10 / M", "UK 12 / L", "UK 14 / XL"] or ["38", "39", "40", "41"] or ["One Size"]
  colors: ProductColor[];
  isNewArrival?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
}
