export type UserRole = 'customer' | 'admin' | 'superadmin';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  role: UserRole;
  created_at: string;
  updated_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  recipient_name: string;
  phone: string;
  street_address: string;
  city: string;
  state: string;
  delivery_instructions?: string;
  is_default: boolean;
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image_url?: string;
  display_order: number;
  is_active: boolean;
}

export interface ProductVariant {
  id: string;
  product_id: string;
  size: string;
  color_name: string;
  color_hex: string;
  sku_suffix?: string;
  stock_quantity: number;
}

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  alt_text?: string;
  display_order: number;
  is_primary: boolean;
}

export interface DBProduct {
  id: string;
  category_id?: string;
  category_name?: string;
  name: string;
  slug: string;
  sku: string;
  description: string;
  fabric_details?: string;
  styling_notes?: string;
  price_ngn: number;
  compare_at_price_ngn?: number;
  stock_quantity: number;
  is_new_arrival: boolean;
  is_bestseller: boolean;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  images: ProductImage[];
  variants: ProductVariant[];
  colors: { name: string; hex: string }[];
  sizes: string[];
}

export interface CartItem {
  id: string;
  product_id: string;
  variant_id?: string;
  product: DBProduct;
  selected_size: string;
  selected_color: string;
  quantity: number;
  price_ngn: number;
}

export interface DeliveryZone {
  id: string;
  name: string;
  description?: string;
  delivery_fee_ngn: number;
  estimated_delivery_days: string;
  is_active: boolean;
}

export interface Promotion {
  id: string;
  code: string;
  description?: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number; // e.g. 15 for 15% or 10000 for ₦10,000
  min_spend_ngn: number;
  max_uses?: number;
  times_used: number;
  is_active: boolean;
}

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'abandoned' | 'refunded';

export type FulfillmentStatus = 
  | 'pending_payment'
  | 'paid'
  | 'processing'
  | 'ready_for_dispatch'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_image_url?: string;
  variant_size: string;
  variant_color: string;
  unit_price_ngn: number;
  quantity: number;
  line_total_ngn: number;
}

export interface Order {
  id: string;
  order_number: string;
  user_id?: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    recipient_name: string;
    phone: string;
    street_address: string;
    city: string;
    state: string;
    delivery_instructions?: string;
  };
  delivery_zone?: DeliveryZone;
  subtotal_ngn: number;
  delivery_fee_ngn: number;
  discount_amount_ngn: number;
  total_amount_ngn: number;
  payment_reference?: string;
  payment_status: PaymentStatus;
  fulfillment_status: FulfillmentStatus;
  tracking_number?: string;
  notes?: string;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface StoreSettings {
  brand_name: string;
  tagline: string;
  location: string;
  currency: string;
  currency_symbol: string;
  contact_email: string;
  contact_phone: string;
  whatsapp_number: string;
  free_shipping_threshold_ngn: number;
  low_stock_threshold: number;
  instagram_url: string;
  facebook_url: string;
  pinterest_url: string;
}
