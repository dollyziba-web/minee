import { DBProduct, Category, DeliveryZone, Promotion, Order, StoreSettings, Address } from '../types/database';
import { PRODUCTS, HOME_LATEST_EDIT } from '../data/products';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

// Local storage keys
const PRODUCTS_KEY = 'zinat_luxe_products_v3';
const ORDERS_KEY = 'zinat_luxe_orders_v2';
const SETTINGS_KEY = 'zinat_luxe_settings_v2';
const PROMOTIONS_KEY = 'zinat_luxe_promotions_v2';
const ZONES_KEY = 'zinat_luxe_delivery_zones_v2';
const ADDRESSES_KEY = 'zinat_luxe_addresses_v2';

export const DEFAULT_DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'zone-lagos-island',
    name: 'Lagos (Island & Lekki/Ikoyi)',
    description: 'Express White-Glove Courier',
    delivery_fee_ngn: 4500,
    estimated_delivery_days: 'Same Day - 24 Hours',
    is_active: true
  },
  {
    id: 'zone-lagos-mainland',
    name: 'Lagos (Mainland & Suburbs)',
    description: 'Direct Priority Dispatch',
    delivery_fee_ngn: 3500,
    estimated_delivery_days: '24 - 48 Hours',
    is_active: true
  },
  {
    id: 'zone-abuja',
    name: 'Abuja (FCT)',
    description: 'Air Cargo Express Delivery',
    delivery_fee_ngn: 6500,
    estimated_delivery_days: '2 - 3 Business Days',
    is_active: true
  },
  {
    id: 'zone-ph',
    name: 'Port Harcourt & South-South',
    description: 'Secure Priority Dispatch',
    delivery_fee_ngn: 7000,
    estimated_delivery_days: '2 - 4 Business Days',
    is_active: true
  },
  {
    id: 'zone-nationwide',
    name: 'Nationwide (Other Nigerian States)',
    description: 'Registered Premium Courier',
    delivery_fee_ngn: 8500,
    estimated_delivery_days: '3 - 5 Business Days',
    is_active: true
  }
];

export const DEFAULT_PROMOTIONS: Promotion[] = [
  {
    id: 'promo-welcome10',
    code: 'WELCOME10',
    description: '10% Welcome Luxury Privilege for new clients',
    discount_type: 'percentage',
    discount_value: 10,
    min_spend_ngn: 50000,
    times_used: 14,
    is_active: true
  },
  {
    id: 'promo-luxe20k',
    code: 'LUXE20K',
    description: '₦20,000 Special Seasonal Gift on orders over ₦150,000',
    discount_type: 'fixed',
    discount_value: 20000,
    min_spend_ngn: 150000,
    times_used: 8,
    is_active: true
  }
];

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  brand_name: 'ZINAT LUXE',
  tagline: 'The Art of Feminine Elegance',
  location: 'Nigeria',
  currency: 'NGN',
  currency_symbol: '₦',
  contact_email: 'dollyziba@gmail.com',
  contact_phone: '09129129572',
  whatsapp_number: '09129129572',
  free_shipping_threshold_ngn: 250000,
  low_stock_threshold: 3,
  instagram_url: 'https://instagram.com',
  facebook_url: 'https://facebook.com',
  pinterest_url: 'https://pinterest.com'
};

export const CATEGORIES: Category[] = [
  {
    id: 'cat-dresses',
    name: 'Dresses',
    slug: 'dresses',
    description: 'Haute couture gowns, evening slips & red-carpet silhouettes',
    image_url: '/images/categories/cat_clothing.jpg',
    display_order: 1,
    is_active: true
  },
  {
    id: 'cat-tops',
    name: 'Tops & Blouses',
    slug: 'tops',
    description: 'Silk draped camisoles, organza blouses & structured corsets',
    image_url: '/images/products/home_edit_rose_gown.jpg',
    display_order: 2,
    is_active: true
  },
  {
    id: 'cat-sets',
    name: 'Two-Piece Sets',
    slug: 'two-piece-sets',
    description: 'Effortless co-ord ensembles tailored in fine fabrics',
    image_url: '/images/products/dress_emerald_pleated.jpg',
    display_order: 3,
    is_active: true
  },
  {
    id: 'cat-corporate',
    name: 'Corporate Wear',
    slug: 'corporate-wear',
    description: 'Sharp double-breasted blazers, trousers & executive wear',
    image_url: '/images/products/dress_gold_jacquard.jpg',
    display_order: 4,
    is_active: true
  },
  {
    id: 'cat-bags',
    name: 'Handbags & Purses',
    slug: 'handbags',
    description: 'Artisanal calfskin satchels, crystal minaudières & totes',
    image_url: '/images/categories/cat_handbags.jpg',
    display_order: 5,
    is_active: true
  },
  {
    id: 'cat-shoes',
    name: 'Shoes & Footwear',
    slug: 'shoes',
    description: 'Crystal stilettos, mules, velvet pumps & elegant flats',
    image_url: '/images/services/service_shoes_gem.jpg',
    display_order: 6,
    is_active: true
  },
  {
    id: 'cat-accessories',
    name: 'Fashion Accessories',
    slug: 'accessories',
    description: 'Fine jewelry sets, gemstone chokers & silk foulards',
    image_url: '/images/services/service_necklace_gem.jpg',
    display_order: 7,
    is_active: true
  }
];

// Helper to convert existing products to DBProducts
function seedInitialProducts(): DBProduct[] {
  const allRaw = [...HOME_LATEST_EDIT, ...PRODUCTS];
  // Deduplicate by ID
  const map = new Map<string, DBProduct>();

  allRaw.forEach((p, idx) => {
    if (map.has(p.id)) return;

    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const stock = p.inStock ? 12 : 0;

    const dbProd: DBProduct = {
      id: p.id,
      name: p.name,
      slug: slug || `product-${idx}`,
      sku: p.sku || `ZL-${idx + 100}`,
      description: p.description,
      fabric_details: p.fabricDetails,
      styling_notes: p.stylingNotes,
      price_ngn: p.price,
      compare_at_price_ngn: p.isNewArrival ? undefined : Math.round(p.price * 1.15),
      stock_quantity: stock,
      is_new_arrival: !!p.isNewArrival,
      is_bestseller: !!p.isBestseller,
      is_featured: idx < 4,
      is_published: true,
      category_name: p.category,
      created_at: new Date(Date.now() - idx * 86400000).toISOString(),
      updated_at: new Date().toISOString(),
      images: [
        {
          id: `img-${p.id}-1`,
          product_id: p.id,
          image_url: p.image,
          alt_text: p.name,
          display_order: 1,
          is_primary: true
        },
        ...(p.hoverImage ? [{
          id: `img-${p.id}-2`,
          product_id: p.id,
          image_url: p.hoverImage,
          alt_text: `${p.name} alternate angle`,
          display_order: 2,
          is_primary: false
        }] : [])
      ],
      variants: (p.sizes || ['One Size']).flatMap((size, sIdx) => 
        (p.colors || [{ name: 'Default', hex: '#7B1528' }]).map((col, cIdx) => ({
          id: `var-${p.id}-${sIdx}-${cIdx}`,
          product_id: p.id,
          size,
          color_name: col.name,
          color_hex: col.hex,
          stock_quantity: Math.floor(stock / (p.sizes.length || 1)),
          sku_suffix: `${size.substring(0, 3)}-${col.name.substring(0, 3)}`.toUpperCase()
        }))
      ),
      colors: p.colors || [],
      sizes: p.sizes || ['One Size']
    };

    map.set(p.id, dbProd);
  });

  return Array.from(map.values());
}

// Initial Sample Orders for Real History
function seedInitialOrders(products: DBProduct[]): Order[] {
  if (products.length < 2) return [];

  const p1 = products[0];
  const p2 = products[1];

  return [
    {
      id: 'ord-zl-001',
      order_number: 'ZL-2026-9041',
      customer_name: 'Amina Al-Hassan',
      customer_email: 'amina.alhassan@gmail.com',
      customer_phone: '08031234567',
      shipping_address: {
        recipient_name: 'Amina Al-Hassan',
        phone: '08031234567',
        street_address: '14 Alexander Avenue, Ikoyi',
        city: 'Lagos',
        state: 'Lagos State',
        delivery_instructions: 'Call security gate upon arrival'
      },
      delivery_zone: DEFAULT_DELIVERY_ZONES[0],
      subtotal_ngn: p1.price_ngn,
      delivery_fee_ngn: 4500,
      discount_amount_ngn: 0,
      total_amount_ngn: p1.price_ngn + 4500,
      payment_reference: 'pay_ref_test_9041284',
      payment_status: 'paid',
      fulfillment_status: 'ready_for_dispatch',
      tracking_number: 'ZL-EXP-7721-NG',
      notes: 'Gift wrap requested with handwritten note',
      items: [
        {
          id: 'item-1',
          order_id: 'ord-zl-001',
          product_id: p1.id,
          product_name: p1.name,
          product_image_url: p1.images[0]?.image_url,
          variant_size: p1.sizes[0] || 'Standard',
          variant_color: p1.colors[0]?.name || 'Standard',
          unit_price_ngn: p1.price_ngn,
          quantity: 1,
          line_total_ngn: p1.price_ngn
        }
      ],
      created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
      updated_at: new Date(Date.now() - 3600000 * 2).toISOString()
    },
    {
      id: 'ord-zl-002',
      order_number: 'ZL-2026-8912',
      customer_name: 'Dr. Folashade Adeleke',
      customer_email: 'folashade.adeleke@yahoo.com',
      customer_phone: '08129876543',
      shipping_address: {
        recipient_name: 'Dr. Folashade Adeleke',
        phone: '08129876543',
        street_address: '22 Maitama Crescent, District 1',
        city: 'Abuja',
        state: 'Federal Capital Territory',
        delivery_instructions: 'Deliver to office reception'
      },
      delivery_zone: DEFAULT_DELIVERY_ZONES[2],
      subtotal_ngn: p2.price_ngn,
      delivery_fee_ngn: 6500,
      discount_amount_ngn: 10000,
      total_amount_ngn: p2.price_ngn + 6500 - 10000,
      payment_reference: 'pay_ref_test_8819203',
      payment_status: 'paid',
      fulfillment_status: 'delivered',
      tracking_number: 'ZL-AIR-4410-FCT',
      items: [
        {
          id: 'item-2',
          order_id: 'ord-zl-002',
          product_id: p2.id,
          product_name: p2.name,
          product_image_url: p2.images[0]?.image_url,
          variant_size: p2.sizes[0] || 'Standard',
          variant_color: p2.colors[0]?.name || 'Standard',
          unit_price_ngn: p2.price_ngn,
          quantity: 1,
          line_total_ngn: p2.price_ngn
        }
      ],
      created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 1).toISOString()
    }
  ];
}

class StoreService {
  private products: DBProduct[] = [];
  private orders: Order[] = [];
  private settings: StoreSettings = DEFAULT_STORE_SETTINGS;
  private promotions: Promotion[] = DEFAULT_PROMOTIONS;
  private deliveryZones: DeliveryZone[] = DEFAULT_DELIVERY_ZONES;

  constructor() {
    this.initStore();
  }

  private initStore() {
    // 1. Products
    const storedProds = localStorage.getItem(PRODUCTS_KEY);
    if (storedProds) {
      try {
        this.products = JSON.parse(storedProds);
      } catch {
        this.products = seedInitialProducts();
        this.saveProducts();
      }
    } else {
      this.products = seedInitialProducts();
      this.saveProducts();
    }

    // 2. Orders
    const storedOrders = localStorage.getItem(ORDERS_KEY);
    if (storedOrders) {
      try {
        this.orders = JSON.parse(storedOrders);
      } catch {
        this.orders = seedInitialOrders(this.products);
        this.saveOrders();
      }
    } else {
      this.orders = seedInitialOrders(this.products);
      this.saveOrders();
    }

    // 3. Settings
    const storedSettings = localStorage.getItem(SETTINGS_KEY);
    if (storedSettings) {
      try {
        this.settings = { ...DEFAULT_STORE_SETTINGS, ...JSON.parse(storedSettings) };
      } catch {
        this.settings = DEFAULT_STORE_SETTINGS;
      }
    }

    // 4. Promotions
    const storedPromos = localStorage.getItem(PROMOTIONS_KEY);
    if (storedPromos) {
      try {
        this.promotions = JSON.parse(storedPromos);
      } catch {
        this.promotions = DEFAULT_PROMOTIONS;
      }
    }

    // 5. Zones
    const storedZones = localStorage.getItem(ZONES_KEY);
    if (storedZones) {
      try {
        this.deliveryZones = JSON.parse(storedZones);
      } catch {
        this.deliveryZones = DEFAULT_DELIVERY_ZONES;
      }
    }
  }

  private saveProducts() {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(this.products));
  }

  private saveOrders() {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(this.orders));
  }

  private saveSettings() {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(this.settings));
  }

  private savePromotions() {
    localStorage.setItem(PROMOTIONS_KEY, JSON.stringify(this.promotions));
  }

  private saveZones() {
    localStorage.setItem(ZONES_KEY, JSON.stringify(this.deliveryZones));
  }

  // --- Products API ---
  async getProducts(filter?: {
    category?: string;
    search?: string;
    sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'popular';
    isPublishedOnly?: boolean;
  }): Promise<DBProduct[]> {
    let prods = [...this.products];

    if (filter?.isPublishedOnly !== false) {
      prods = prods.filter(p => p.is_published);
    }

    if (filter?.category && filter.category !== 'ALL') {
      const catUpper = filter.category.toUpperCase();
      prods = prods.filter(p => 
        p.category_name?.toUpperCase() === catUpper || 
        p.category_name?.toUpperCase().includes(catUpper)
      );
    }

    if (filter?.search) {
      const q = filter.search.toLowerCase().trim();
      prods = prods.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    }

    if (filter?.sortBy) {
      switch (filter.sortBy) {
        case 'price_asc':
          prods.sort((a, b) => a.price_ngn - b.price_ngn);
          break;
        case 'price_desc':
          prods.sort((a, b) => b.price_ngn - a.price_ngn);
          break;
        case 'popular':
          prods.sort((a, b) => (b.is_bestseller ? 1 : 0) - (a.is_bestseller ? 1 : 0));
          break;
        case 'newest':
        default:
          prods.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
          break;
      }
    }

    return prods;
  }

  async getProductBySlug(slug: string): Promise<DBProduct | null> {
    const prod = this.products.find(p => p.slug === slug || p.id === slug);
    return prod || null;
  }

  async getProductById(id: string): Promise<DBProduct | null> {
    const prod = this.products.find(p => p.id === id);
    return prod || null;
  }

  async saveProduct(productData: Partial<DBProduct>): Promise<DBProduct> {
    if (productData.id) {
      // Update
      const index = this.products.findIndex(p => p.id === productData.id);
      if (index !== -1) {
        this.products[index] = {
          ...this.products[index],
          ...productData,
          updated_at: new Date().toISOString()
        };
        this.saveProducts();
        return this.products[index];
      }
    }

    // Create New
    const newId = `prod-${Date.now()}`;
    const slug = (productData.name || 'product')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const newProd: DBProduct = {
      id: newId,
      name: productData.name || 'New Luxury Piece',
      slug: `${slug}-${Math.floor(100 + Math.random() * 900)}`,
      sku: productData.sku || `ZL-${Math.floor(1000 + Math.random() * 9000)}`,
      description: productData.description || '',
      fabric_details: productData.fabric_details || '',
      styling_notes: productData.styling_notes || '',
      price_ngn: Number(productData.price_ngn) || 0,
      compare_at_price_ngn: productData.compare_at_price_ngn ? Number(productData.compare_at_price_ngn) : undefined,
      stock_quantity: Number(productData.stock_quantity) || 0,
      is_new_arrival: !!productData.is_new_arrival,
      is_bestseller: !!productData.is_bestseller,
      is_featured: !!productData.is_featured,
      is_published: productData.is_published !== false,
      category_name: productData.category_name || 'DRESSES',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      images: productData.images && productData.images.length > 0 ? productData.images : [
        {
          id: `img-${newId}-1`,
          product_id: newId,
          image_url: '/images/products/home_edit_rose_gown.jpg',
          alt_text: productData.name || 'Product',
          display_order: 1,
          is_primary: true
        }
      ],
      variants: productData.variants || [],
      colors: productData.colors || [{ name: 'Burgundy', hex: '#7B1528' }],
      sizes: productData.sizes || ['UK 8 / S', 'UK 10 / M', 'UK 12 / L']
    };

    this.products.unshift(newProd);
    this.saveProducts();
    return newProd;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const lenBefore = this.products.length;
    this.products = this.products.filter(p => p.id !== id);
    if (this.products.length !== lenBefore) {
      this.saveProducts();
      return true;
    }
    return false;
  }

  // --- Orders API ---
  async getOrders(userId?: string): Promise<Order[]> {
    if (userId) {
      return this.orders.filter(o => o.user_id === userId);
    }
    return [...this.orders];
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | null> {
    const order = this.orders.find(o => o.order_number === orderNumber || o.id === orderNumber);
    return order || null;
  }

  async createOrder(orderData: Omit<Order, 'id' | 'order_number' | 'created_at' | 'updated_at'>): Promise<Order> {
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `ZL-${new Date().getFullYear()}-${randomSuffix}`;
    const id = `ord-${Date.now()}`;

    const newOrder: Order = {
      ...orderData,
      id,
      order_number: orderNumber,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    // Deduct stock quantity safely
    newOrder.items.forEach(item => {
      const prod = this.products.find(p => p.id === item.product_id);
      if (prod) {
        prod.stock_quantity = Math.max(0, prod.stock_quantity - item.quantity);
      }
    });
    this.saveProducts();

    this.orders.unshift(newOrder);
    this.saveOrders();
    return newOrder;
  }

  async updateOrderStatus(orderId: string, status: {
    payment_status?: Order['payment_status'];
    fulfillment_status?: Order['fulfillment_status'];
    tracking_number?: string;
  }): Promise<Order | null> {
    const order = this.orders.find(o => o.id === orderId || o.order_number === orderId);
    if (!order) return null;

    if (status.payment_status) order.payment_status = status.payment_status;
    if (status.fulfillment_status) order.fulfillment_status = status.fulfillment_status;
    if (status.tracking_number !== undefined) order.tracking_number = status.tracking_number;
    order.updated_at = new Date().toISOString();

    this.saveOrders();
    return order;
  }

  // --- Promotions API ---
  async getPromotions(): Promise<Promotion[]> {
    return [...this.promotions];
  }

  async validatePromoCode(code: string, subtotal: number): Promise<{ valid: boolean; discountAmount: number; message: string }> {
    const promo = this.promotions.find(p => p.code.toUpperCase() === code.trim().toUpperCase() && p.is_active);
    if (!promo) {
      return { valid: false, discountAmount: 0, message: 'Invalid or expired luxury privilege code.' };
    }

    if (subtotal < promo.min_spend_ngn) {
      return {
        valid: false,
        discountAmount: 0,
        message: `Privilege code requires a minimum order of ₦${promo.min_spend_ngn.toLocaleString()}.`
      };
    }

    let discount = 0;
    if (promo.discount_type === 'percentage') {
      discount = Math.round((subtotal * promo.discount_value) / 100);
    } else {
      discount = promo.discount_value;
    }

    return {
      valid: true,
      discountAmount: Math.min(discount, subtotal),
      message: `${promo.description || 'Privilege discount applied successfully.'}`
    };
  }

  async savePromotion(promo: Partial<Promotion>): Promise<Promotion> {
    if (promo.id) {
      const idx = this.promotions.findIndex(p => p.id === promo.id);
      if (idx !== -1) {
        this.promotions[idx] = { ...this.promotions[idx], ...promo };
        this.savePromotions();
        return this.promotions[idx];
      }
    }

    const newPromo: Promotion = {
      id: `promo-${Date.now()}`,
      code: (promo.code || 'LUXE').toUpperCase(),
      description: promo.description || '',
      discount_type: promo.discount_type || 'percentage',
      discount_value: Number(promo.discount_value) || 10,
      min_spend_ngn: Number(promo.min_spend_ngn) || 0,
      max_uses: promo.max_uses,
      times_used: 0,
      is_active: promo.is_active !== false
    };

    this.promotions.unshift(newPromo);
    this.savePromotions();
    return newPromo;
  }

  // --- Delivery Zones API ---
  async getDeliveryZones(): Promise<DeliveryZone[]> {
    return [...this.deliveryZones];
  }

  async saveDeliveryZone(zone: Partial<DeliveryZone>): Promise<DeliveryZone> {
    if (zone.id) {
      const idx = this.deliveryZones.findIndex(z => z.id === zone.id);
      if (idx !== -1) {
        this.deliveryZones[idx] = { ...this.deliveryZones[idx], ...zone };
        this.saveZones();
        return this.deliveryZones[idx];
      }
    }

    const newZone: DeliveryZone = {
      id: `zone-${Date.now()}`,
      name: zone.name || 'New Delivery Zone',
      description: zone.description || '',
      delivery_fee_ngn: Number(zone.delivery_fee_ngn) || 4000,
      estimated_delivery_days: zone.estimated_delivery_days || '2 - 3 Days',
      is_active: zone.is_active !== false
    };

    this.deliveryZones.push(newZone);
    this.saveZones();
    return newZone;
  }

  // --- Addresses API ---
  getSavedAddresses(userId: string): Address[] {
    const raw = localStorage.getItem(`${ADDRESSES_KEY}_${userId}`);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        return [];
      }
    }
    return [];
  }

  saveAddress(userId: string, address: Omit<Address, 'id' | 'user_id' | 'created_at'>): Address {
    const current = this.getSavedAddresses(userId);
    const newAddr: Address = {
      ...address,
      id: `addr-${Date.now()}`,
      user_id: userId,
      created_at: new Date().toISOString()
    };

    if (newAddr.is_default) {
      current.forEach(a => { a.is_default = false; });
    } else if (current.length === 0) {
      newAddr.is_default = true;
    }

    current.unshift(newAddr);
    localStorage.setItem(`${ADDRESSES_KEY}_${userId}`, JSON.stringify(current));
    return newAddr;
  }

  deleteAddress(userId: string, addressId: string): void {
    const current = this.getSavedAddresses(userId).filter(a => a.id !== addressId);
    localStorage.setItem(`${ADDRESSES_KEY}_${userId}`, JSON.stringify(current));
  }

  // --- Store Settings API ---
  async getSettings(): Promise<StoreSettings> {
    return { ...this.settings };
  }

  async updateSettings(newSettings: Partial<StoreSettings>): Promise<StoreSettings> {
    this.settings = { ...this.settings, ...newSettings };
    this.saveSettings();
    return this.settings;
  }
}

export const storeService = new StoreService();
