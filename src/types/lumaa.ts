export type Language = 'zh' | 'en';

export type PageView =
  | 'home'
  | 'about'
  | 'collaborators'
  | 'merch'
  | 'socials'
  | 'catalog'
  | 'product-detail'
  | 'policies'
  | 'faq';

export type ProductCategory = '饰品挂件' | '包袋收纳' | '桌面文具';

export interface ProductVariant {
  id: string;
  name: string;
  nameEn: string;
  color: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  en: string;
  category: ProductCategory;
  categoryEn: string;
  designer: string;
  price: number;
  img: string;
  desc: string;
  descEn: string;
  whatIsIt: string;
  whatIsItEn: string;
  material: string;
  materialEn: string;
  size: string;
  leadTime: string;
  leadTimeEn: string;
  variants: ProductVariant[];
}

export interface CartItem {
  key: string;
  id: string;
  variantId: string;
  qty: number;
}

export interface CatalogFilterState {
  ip: string;
  category: string;
  minPrice: number | null;
  maxPrice: number | null;
  sort: 'default' | 'price-asc' | 'price-desc';
}
