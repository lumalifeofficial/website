export type Lang = 'zh' | 'en';

export type PageView =
  | 'home'
  | 'merch'
  | 'catalog'
  | 'product-detail'
  | 'about'
  | 'collaborators'
  | 'socials'
  | 'policies'
  | 'faq';

export type CategoryFilter = 'all' | '饰品挂件' | '包袋收纳' | '桌面文具';

export type SortOption = 'default' | 'price-asc' | 'price-desc';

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
  category: Exclude<CategoryFilter, 'all'>;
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
