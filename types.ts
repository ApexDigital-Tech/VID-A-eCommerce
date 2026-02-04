
export enum AppView {
  LANDING = 'landing',
  CATALOG = 'catalog',
  PRODUCT_DETAIL = 'product-detail',
  CART = 'cart',
  CHECKOUT = 'checkout',
  CONFIRMATION = 'confirmation',
  TRACKING = 'tracking',
  PRODUCER_DASHBOARD = 'producer-dashboard',
  PRODUCER_INVENTORY = 'producer-inventory',
  PRODUCER_ORDERS = 'producer-orders',
  PRODUCER_ORDER_DETAIL = 'producer-order-detail',
  PRODUCER_ANALYTICS = 'producer-analytics',
  PRODUCER_SETTINGS = 'producer-settings',
  PRODUCER_PROFILE = 'producer-profile',
  AUTH = 'auth',
  ABOUT = 'about',
  PRODUCERS = 'producers'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  producer: string;
  region: string;
  category: string;
  image: string;
  badge?: string;
  status?: string;
  sku?: string;
  stock?: number;
  short_description?: string;
  long_description?: string;
  unit_measure?: string;
  discount?: number;
}

export interface Profile {
  id: string;
  full_name?: string;
  farm_name?: string;
  bio?: string;
  region?: string;
  phone?: string;
  avatar_url?: string;
  cover_image_url?: string;
  role?: 'buyer' | 'producer';
}

export interface Order {
  id: string;
  customer: string;
  region: string;
  date: string;
  status: 'pending' | 'preparing' | 'shipped' | 'delivered';
  amount: number;
  items: string[];
}
