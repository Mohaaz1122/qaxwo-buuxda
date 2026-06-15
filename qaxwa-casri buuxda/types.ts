export enum MenuCategory {
  HOT_DRINKS = 'Cabitaanka Kulul',
  COLD_DRINKS = 'Cabitaanka Qabow',
  PASTRIES = 'Cuntooyinka Fudud'
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  price_display: string;
  category: MenuCategory;
  image_url: string;
  is_available: number;
}

export interface Message {
  role: 'user' | 'ai';
  content: string;
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Order {
  id: number;
  customer_name: string;
  customer_phone: string;
  status: OrderStatus;
  total_price: number;
  note: string | null;
  created_at: string;
  updated_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  menu_item_id: number;
  item_name: string;
  quantity: number;
  price: number;
}