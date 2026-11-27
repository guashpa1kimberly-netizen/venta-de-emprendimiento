export type ScreenId = 1 | 2 | 3 | 4;

export type UserRole = 'admin' | 'guest';

export interface Product {
  id: string;
  name: string;
  category: 'Ropa' | 'Accesorios' | 'Calzado' | 'Regalos' | 'Novedades';
  price: number;
  image: string;
  description: string;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
