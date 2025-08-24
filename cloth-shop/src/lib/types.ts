export type ProductImage = {
  url: string;
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  images: ProductImage[];
  colors: string[];
  sizes: string[];
  category: string;
  brand: string;
};

export type CartItem = {
  productId: string;
  size?: string;
  color?: string;
  quantity: number;
};

