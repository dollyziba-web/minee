import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Settings, 
  Percent, 
  Truck, 
  LogOut, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Plus, 
  Search, 
  Edit3, 
  Trash2, 
  ExternalLink,
  ShieldAlert,
  ArrowUpRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { storeService } from '../../services/storeService';
import { DBProduct, Order, DeliveryZone, Promotion, StoreSettings } from '../../types/database';

export const AdminDashboard: React.FC = () => {
  const { user, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const getActiveTab = () => {
    if (location.pathname.includes('/products')) return 'products';
    if (location.pathname.includes('/orders')) return 'orders';
    if (location.pathname.includes('/inventory')) return 'inventory';
    if (location.pathname.includes('/promotions')) return 'promotions';
    if (location.pathname.includes('/delivery')) return 'delivery';
    if (location.pathname.includes('/customers')) return 'overview';
    if (location.pathname.includes('/analytics')) return 'overview';
    if (location.pathname.includes('/settings')) return 'overview';
    return searchParams.get('tab') || 'overview';
  };

  const tab = getActiveTab();

  const [products, setProducts] = useState<DBProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [deliveryZones, setDeliveryZones] = useState<DeliveryZone[]>([]);
  const [settings, setSettings] = useState<StoreSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Modals & Forms
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<DBProduct> | null>(null);

  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [newPromo, setNewPromo] = useState<Partial<Promotion>>({
    code: '',
    discount_type: 'percentage',
    discount_value: 10,
    min_spend_ngn: 50000,
    description: ''
  });

  const [isZoneModalOpen, setIsZoneModalOpen] = useState(false);
  const [newZone, setNewZone] = useState<Partial<DeliveryZone>>({
    name: '',
    delivery_fee_ngn: 4500,
    estimated_delivery_days: '2 - 3 Days',
    description: ''
  });

  // Search & Filters
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL');

  useEffect(() => {
    if (!user || !isAdmin) {
      // If not logged in as admin, check if user exists
      if (!user) {
        navigate('/login?redirect=/admin');
      }
      return;
    }

    const loadAdminData = async () => {
      setIsLoading(true);
      const prods = await storeService.getProducts({ isPublishedOnly: false });
      setProducts(prods);

      const ords = await storeService.getOrders();
      setOrders(ords);

      const promos = await storeService.getPromotions();
      setPromotions(promos);

      const zones = await storeService.getDeliveryZones();
      setDeliveryZones(zones);

      const sett = await storeService.getSettings();
      setSettings(sett);

      setIsLoading(false);
    };

    loadAdminData();
  }, [user, isAdmin, navigate]);

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#171414] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#7B1528] flex items-center justify-center text-white mb-2">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-3xl text-white">Administrator Restricted Portal</h1>
        <p className="text-xs text-white/70 max-w-sm leading-relaxed">
          Access to the ZINAT LUXE business management console requires verified administrator privileges.
        </p>
        <div className="pt-2">
          <Link
            to="/login"
            className="px-6 py-3 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase hover:bg-[#671C27] transition-colors"
          >
            Sign In with Admin Credentials
          </Link>
        </div>
      </div>
    );
  }

  // Analytics Metrics
  const totalRevenue = orders
    .filter(o => o.payment_status === 'paid')
    .reduce((sum, o) => sum + o.total_amount_ngn, 0);

  const pendingOrders = orders.filter(o => o.fulfillment_status === 'paid' || o.fulfillment_status === 'processing');
  const lowStockCount = products.filter(p => p.stock_quantity <= 3).length;

  // Handlers
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    await storeService.saveProduct(editingProduct);
    const updated = await storeService.getProducts({ isPublishedOnly: false });
    setProducts(updated);
    setIsProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to remove this piece from the boutique?')) {
      await storeService.deleteProduct(id);
      const updated = await storeService.getProducts({ isPublishedOnly: false });
      setProducts(updated);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: Order['fulfillment_status']) => {
    await storeService.updateOrderStatus(orderId, { fulfillment_status: status });
    const ords = await storeService.getOrders();
    setOrders(ords);
  };

  const handleSavePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    await storeService.savePromotion(newPromo);
    const promos = await storeService.getPromotions();
    setPromotions(promos);
    setIsPromoModalOpen(false);
    setNewPromo({ code: '', discount_type: 'percentage', discount_value: 10, min_spend_ngn: 50000 });
  };

  const handleSaveZone = async (e: React.FormEvent) => {
    e.preventDefault();
    await storeService.saveDeliveryZone(newZone);
    const zones = await storeService.getDeliveryZones();
    setDeliveryZones(zones);
    setIsZoneModalOpen(false);
    setNewZone({ name: '', delivery_fee_ngn: 4500, estimated_delivery_days: '2 - 3 Days' });
  };

  const handleStockAdjust = async (product: DBProduct, delta: number) => {
    const newStock = Math.max(0, product.stock_quantity + delta);
    await storeService.saveProduct({ ...product, stock_quantity: newStock });
    const updated = await storeService.getProducts({ isPublishedOnly: false });
    setProducts(updated);
  };

  const filteredOrders = orders.filter(o => {
    const matchesSearch = 
      o.order_number.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customer_email.toLowerCase().includes(orderSearch.toLowerCase());
    
    if (orderStatusFilter === 'ALL') return matchesSearch;
    return matchesSearch && o.fulfillment_status === orderStatusFilter;
  });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category_name?.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8EDE6] text-[#171414] flex flex-col">
      
      {/* Admin Top Navigation */}
      <header className="bg-[#171414] text-white px-6 py-4 border-b border-[#B99462]/30 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <span className="font-serif text-xl tracking-[0.2em] font-medium text-[#FFF8F3]">
            ZINAT LUXE
          </span>
          <span className="bg-[#7B1528] text-white text-[9px] font-sans font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs">
            Admin Suite
          </span>
        </div>

        <div className="flex items-center space-x-4 text-xs font-sans">
          <Link
            to="/"
            target="_blank"
            className="text-white/80 hover:text-white flex items-center space-x-1 transition-colors"
          >
            <span>View Public Boutique</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <span className="h-4 w-[1px] bg-white/20" />

          <span className="text-[#B99462] hidden sm:inline">
            Director: <strong>{user.full_name}</strong>
          </span>

          <button
            onClick={() => {
              signOut();
              navigate('/login');
            }}
            className="text-white/70 hover:text-white flex items-center space-x-1 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Admin Dashboard Body */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-8">
        
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto space-x-2 border-b border-[#7B1528]/15 pb-3 mb-8 text-xs font-sans font-semibold tracking-luxury uppercase">
          <button
            onClick={() => setSearchParams({ tab: 'overview' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'overview' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Overview
          </button>

          <button
            onClick={() => setSearchParams({ tab: 'products' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'products' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Products ({products.length})
          </button>

          <button
            onClick={() => setSearchParams({ tab: 'orders' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'orders' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Orders ({orders.length})
          </button>

          <button
            onClick={() => setSearchParams({ tab: 'inventory' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'inventory' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Inventory Alerts {lowStockCount > 0 && `(${lowStockCount})`}
          </button>

          <button
            onClick={() => setSearchParams({ tab: 'promotions' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'promotions' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Promotions ({promotions.length})
          </button>

          <button
            onClick={() => setSearchParams({ tab: 'delivery' })}
            className={`px-4 py-2 rounded-xs transition-colors shrink-0 ${
              tab === 'delivery' ? 'bg-[#7B1528] text-white shadow-xs' : 'bg-white text-[#171414] hover:bg-[#F8EDE6]'
            }`}
          >
            Delivery Zones ({deliveryZones.length})
          </button>
        </div>

        {/* 1. OVERVIEW TAB */}
        {tab === 'overview' && (
          <div className="space-y-8">
            
            {/* Top KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                    Total Verified Revenue
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#7B1528]/10 text-[#7B1528] flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <strong className="font-serif text-3xl font-semibold text-[#171414] block mt-2">
                  ₦{totalRevenue.toLocaleString()}
                </strong>
                <span className="text-[11px] text-emerald-700 font-medium mt-1 block">
                  ● Paystack Verified Transactions
                </span>
              </div>

              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                    Orders in Processing
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#B99462]/20 text-[#B99462] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
                <strong className="font-serif text-3xl font-semibold text-[#7B1528] block mt-2">
                  {pendingOrders.length}
                </strong>
                <span className="text-[11px] text-[#171414]/60 mt-1 block">
                  Awaiting dispatch / fulfillment
                </span>
              </div>

              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                    Active Catalog Pieces
                  </span>
                  <div className="w-8 h-8 rounded-full bg-[#7B1528]/10 text-[#7B1528] flex items-center justify-center">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
                <strong className="font-serif text-3xl font-semibold text-[#171414] block mt-2">
                  {products.length}
                </strong>
                <span className="text-[11px] text-[#171414]/60 mt-1 block">
                  Across 7 haute categories
                </span>
              </div>

              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                    Low Stock Alerts
                  </span>
                  <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                </div>
                <strong className="font-serif text-3xl font-semibold text-amber-900 block mt-2">
                  {lowStockCount}
                </strong>
                <span className="text-[11px] text-amber-800 font-medium mt-1 block">
                  Pieces with ≤ 3 stock left
                </span>
              </div>
            </div>

            {/* Recent Orders Overview */}
            <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b border-[#7B1528]/15 pb-3">
                <h2 className="font-serif text-xl font-medium text-[#171414]">
                  Recent Client Acquisitions
                </h2>
                <button
                  onClick={() => setSearchParams({ tab: 'orders' })}
                  className="text-xs text-[#7B1528] font-semibold tracking-luxury uppercase hover:underline"
                >
                  View All Orders →
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-sans">
                  <thead>
                    <tr className="border-b border-[#7B1528]/10 text-[10px] uppercase tracking-luxury text-[#B99462]">
                      <th className="py-2.5">Order</th>
                      <th className="py-2.5">Client</th>
                      <th className="py-2.5">Date</th>
                      <th className="py-2.5">Total Amount</th>
                      <th className="py-2.5">Status</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#7B1528]/10">
                    {orders.slice(0, 5).map(o => (
                      <tr key={o.id} className="hover:bg-[#F8EDE6]/30">
                        <td className="py-3 font-serif font-bold text-[#7B1528]">{o.order_number}</td>
                        <td className="py-3">
                          <strong className="text-[#171414] block">{o.customer_name}</strong>
                          <span className="text-[11px] text-[#171414]/60">{o.customer_email}</span>
                        </td>
                        <td className="py-3 text-[#171414]/70">
                          {new Date(o.created_at).toLocaleDateString('en-NG')}
                        </td>
                        <td className="py-3 font-serif font-semibold text-[#171414]">
                          ₦{o.total_amount_ngn.toLocaleString()}
                        </td>
                        <td className="py-3">
                          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] px-2 py-0.5 uppercase font-semibold">
                            {o.fulfillment_status.replace(/_/g, ' ')}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            onClick={() => setSearchParams({ tab: 'orders' })}
                            className="text-[#7B1528] hover:underline font-medium"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* 2. PRODUCTS TAB */}
        {tab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#171414]">
                  Boutique Collection Catalogue
                </h2>
                <p className="text-xs text-[#171414]/70">Manage pieces, photography, prices, and stock.</p>
              </div>

              <button
                onClick={() => {
                  setEditingProduct({
                    name: '',
                    category_name: 'DRESSES',
                    price_ngn: 150000,
                    stock_quantity: 10,
                    description: '',
                    fabric_details: '',
                    sizes: ['UK 8 / S', 'UK 10 / M', 'UK 12 / L'],
                    colors: [{ name: 'Burgundy', hex: '#7B1528' }]
                  });
                  setIsProductModalOpen(true);
                }}
                className="inline-flex items-center space-x-2 px-5 py-3 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-semibold tracking-luxury uppercase transition-colors shadow-md"
              >
                <Plus className="w-4 h-4" />
                <span>Add Luxury Piece</span>
              </button>
            </div>

            {/* Filter bar */}
            <div className="bg-white border border-[#B99462]/30 p-4 flex items-center space-x-3">
              <Search className="w-4 h-4 text-[#B99462]" />
              <input
                type="text"
                placeholder="Search pieces by name, category or SKU..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="w-full text-xs font-sans focus:outline-none"
              />
            </div>

            {/* Products Table */}
            <div className="bg-white border border-[#B99462]/30 shadow-xs overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#F8EDE6]/60 border-b border-[#7B1528]/15 text-[10px] uppercase tracking-luxury text-[#B99462]">
                  <tr>
                    <th className="p-4">Piece</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4 text-center">Stock</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7B1528]/10">
                  {filteredProducts.map(p => (
                    <tr key={p.id} className="hover:bg-[#F8EDE6]/20">
                      <td className="p-4 flex items-center space-x-3">
                        <img
                          src={p.images[0]?.image_url || '/images/products/home_edit_rose_gown.jpg'}
                          alt={p.name}
                          className="w-12 h-16 object-cover object-top border border-[#B99462]/30 bg-[#F8EDE6] shrink-0"
                        />
                        <div>
                          <strong className="font-serif text-sm font-medium text-[#171414] block">{p.name}</strong>
                          <span className="text-[10px] text-[#171414]/60 font-sans">SKU: {p.sku}</span>
                        </div>
                      </td>

                      <td className="p-4 font-sans text-xs text-[#171414]/80">
                        {p.category_name}
                      </td>

                      <td className="p-4 font-serif font-bold text-[#7B1528]">
                        ₦{p.price_ngn.toLocaleString()}
                      </td>

                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 text-[11px] font-bold rounded-xs ${
                          p.stock_quantity <= 3 
                            ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {p.stock_quantity} left
                        </span>
                      </td>

                      <td className="p-4 text-center">
                        <span className={`text-[10px] uppercase font-semibold px-2 py-0.5 ${
                          p.is_published ? 'text-emerald-700 bg-emerald-50' : 'text-gray-500 bg-gray-100'
                        }`}>
                          {p.is_published ? 'Published' : 'Draft'}
                        </span>
                      </td>

                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => {
                            setEditingProduct(p);
                            setIsProductModalOpen(true);
                          }}
                          className="p-1.5 text-[#171414]/60 hover:text-[#7B1528] transition-colors"
                          title="Edit Piece"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 text-[#171414]/40 hover:text-red-700 transition-colors"
                          title="Delete Piece"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Product Edit / Add Modal */}
            {isProductModalOpen && editingProduct && (
              <div className="fixed inset-0 z-50 bg-[#171414]/60 backdrop-blur-xs flex items-center justify-center p-4">
                <div className="bg-white border border-[#B99462] max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-4 animate-fade-in shadow-2xl">
                  <h3 className="font-serif text-2xl text-[#171414]">
                    {editingProduct.id ? 'Edit Luxury Fashion Piece' : 'Add New Luxury Piece'}
                  </h3>

                  <form onSubmit={handleSaveProduct} className="space-y-4 text-xs font-sans">
                    <div>
                      <label className="font-semibold text-[#171414] block mb-1">Product Title *</label>
                      <input
                        type="text"
                        required
                        value={editingProduct.name || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full border border-[#B99462]/40 p-2.5 focus:border-[#7B1528] outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="font-semibold text-[#171414] block mb-1">Category</label>
                        <select
                          value={editingProduct.category_name || 'DRESSES'}
                          onChange={(e) => setEditingProduct({ ...editingProduct, category_name: e.target.value })}
                          className="w-full border border-[#B99462]/40 p-2.5 outline-none"
                        >
                          <option value="DRESSES">Dresses</option>
                          <option value="TOPS">Tops & Blouses</option>
                          <option value="TWO-PIECE SETS">Two-Piece Sets</option>
                          <option value="CORPORATE WEAR">Corporate Wear</option>
                          <option value="HANDBAGS">Handbags & Purses</option>
                          <option value="SHOES">Shoes & Footwear</option>
                          <option value="ACCESSORIES">Fashion Accessories</option>
                        </select>
                      </div>

                      <div>
                        <label className="font-semibold text-[#171414] block mb-1">Price in NGN (₦) *</label>
                        <input
                          type="number"
                          required
                          value={editingProduct.price_ngn || 0}
                          onChange={(e) => setEditingProduct({ ...editingProduct, price_ngn: Number(e.target.value) })}
                          className="w-full border border-[#B99462]/40 p-2.5 outline-none"
                        />
                      </div>

                      <div>
                        <label className="font-semibold text-[#171414] block mb-1">Stock Quantity *</label>
                        <input
                          type="number"
                          required
                          value={editingProduct.stock_quantity || 0}
                          onChange={(e) => setEditingProduct({ ...editingProduct, stock_quantity: Number(e.target.value) })}
                          className="w-full border border-[#B99462]/40 p-2.5 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="font-semibold text-[#171414] block mb-1">Description</label>
                      <textarea
                        rows={3}
                        value={editingProduct.description || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                        className="w-full border border-[#B99462]/40 p-2.5 outline-none"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-[#171414] block mb-1">Fabric & Craftsmanship Details</label>
                      <input
                        type="text"
                        value={editingProduct.fabric_details || ''}
                        onChange={(e) => setEditingProduct({ ...editingProduct, fabric_details: e.target.value })}
                        className="w-full border border-[#B99462]/40 p-2.5 outline-none"
                      />
                    </div>

                    <div className="flex space-x-6 pt-2">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.is_new_arrival || false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, is_new_arrival: e.target.checked })}
                          className="accent-[#7B1528]"
                        />
                        <span>Mark as New Arrival</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={editingProduct.is_bestseller || false}
                          onChange={(e) => setEditingProduct({ ...editingProduct, is_bestseller: e.target.checked })}
                          className="accent-[#7B1528]"
                        />
                        <span>Mark as Bestseller</span>
                      </label>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t">
                      <button
                        type="button"
                        onClick={() => {
                          setIsProductModalOpen(false);
                          setEditingProduct(null);
                        }}
                        className="px-5 py-2.5 border text-xs"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                      >
                        Save Piece
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}

        {/* 3. ORDERS TAB */}
        {tab === 'orders' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#171414]">
                  Client Orders & Dispatch
                </h2>
                <p className="text-xs text-[#171414]/70">Track, fulfill, and update shipment progress.</p>
              </div>

              {/* Status Filter */}
              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="border border-[#B99462]/40 bg-white p-2 text-xs font-sans outline-none"
              >
                <option value="ALL">All Order Statuses</option>
                <option value="paid">Paid & Pending</option>
                <option value="processing">Processing Atelier</option>
                <option value="ready_for_dispatch">Ready for Dispatch</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            <div className="space-y-4">
              {filteredOrders.map(o => (
                <div key={o.id} className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#7B1528]/15 pb-3 gap-3">
                    <div>
                      <span className="font-serif text-lg font-bold text-[#7B1528] block">
                        {o.order_number}
                      </span>
                      <span className="text-xs text-[#171414]/70">
                        Client: <strong>{o.customer_name}</strong> ({o.customer_email}) • {o.customer_phone}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <span className="font-serif text-lg font-bold text-[#171414]">
                        ₦{o.total_amount_ngn.toLocaleString()}
                      </span>
                      <select
                        value={o.fulfillment_status}
                        onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value as any)}
                        className="bg-[#F8EDE6] border border-[#7B1528]/30 px-3 py-1.5 text-xs font-semibold text-[#7B1528] outline-none"
                      >
                        <option value="paid">Paid (Pending Atelier)</option>
                        <option value="processing">Processing</option>
                        <option value="ready_for_dispatch">Ready for Dispatch</option>
                        <option value="shipped">Shipped Courier</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>

                  {/* Order items */}
                  <div className="divide-y divide-[#7B1528]/10 text-xs">
                    {o.items.map((item, idx) => (
                      <div key={idx} className="py-2.5 flex justify-between items-center">
                        <div>
                          <strong>{item.product_name}</strong>
                          <span className="text-[#171414]/60 block text-[11px]">
                            {item.variant_size} • {item.variant_color} (Qty: {item.quantity})
                          </span>
                        </div>
                        <span className="font-serif font-medium">₦{item.line_total_ngn.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  {/* Destination */}
                  <div className="bg-[#F8EDE6]/50 p-3 text-xs flex justify-between items-center">
                    <span>
                      Delivery: <strong>{o.shipping_address.street_address}, {o.shipping_address.city}, {o.shipping_address.state}</strong>
                    </span>
                    <span className="text-emerald-800 font-medium">Paystack Ref: {o.payment_reference || 'N/A'}</span>
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* 4. INVENTORY TAB */}
        {tab === 'inventory' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-medium text-[#171414]">
              Inventory & Real-Time Stock Management
            </h2>

            <div className="bg-white border border-[#B99462]/30 shadow-xs overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#F8EDE6]/60 border-b border-[#7B1528]/15 text-[10px] uppercase tracking-luxury text-[#B99462]">
                  <tr>
                    <th className="p-4">Piece</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">Category</th>
                    <th className="p-4 text-center">Current Stock</th>
                    <th className="p-4 text-center">Adjust Quantity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7B1528]/10">
                  {products.map(p => (
                    <tr key={p.id} className="hover:bg-[#F8EDE6]/20">
                      <td className="p-4 font-serif font-medium text-[#171414]">{p.name}</td>
                      <td className="p-4 text-[#171414]/60">{p.sku}</td>
                      <td className="p-4">{p.category_name}</td>
                      <td className="p-4 text-center">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-xs ${
                          p.stock_quantity <= 3 
                            ? 'bg-amber-100 text-amber-900 border border-amber-300' 
                            : 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        }`}>
                          {p.stock_quantity} units
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <div className="inline-flex items-center space-x-2">
                          <button
                            onClick={() => handleStockAdjust(p, -1)}
                            className="w-7 h-7 bg-white border border-[#7B1528]/40 hover:bg-[#7B1528] hover:text-white transition-colors flex items-center justify-center font-bold"
                          >
                            -
                          </button>
                          <span className="font-bold w-6 text-center">{p.stock_quantity}</span>
                          <button
                            onClick={() => handleStockAdjust(p, 1)}
                            className="w-7 h-7 bg-white border border-[#7B1528]/40 hover:bg-[#7B1528] hover:text-white transition-colors flex items-center justify-center font-bold"
                          >
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. PROMOTIONS TAB */}
        {tab === 'promotions' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#171414]">Privilege & Discount Codes</h2>
                <p className="text-xs text-[#171414]/70">Configure percentage and fixed discounts in NGN.</p>
              </div>
              <button
                onClick={() => setIsPromoModalOpen(true)}
                className="px-4 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase inline-flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Create Privilege Code</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {promotions.map(promo => (
                <div key={promo.id} className="bg-white border border-[#B99462]/30 p-5 shadow-xs space-y-2">
                  <div className="flex justify-between items-center">
                    <strong className="font-serif text-xl text-[#7B1528] tracking-widest">{promo.code}</strong>
                    <span className="bg-emerald-50 text-emerald-800 text-[10px] px-2 py-0.5 font-bold uppercase">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-[#171414]/70">{promo.description}</p>
                  <div className="border-t pt-2 text-xs flex justify-between font-sans">
                    <span>Discount: <strong>{promo.discount_type === 'percentage' ? `${promo.discount_value}%` : `₦${promo.discount_value.toLocaleString()}`}</strong></span>
                    <span>Min: ₦{promo.min_spend_ngn.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal */}
            {isPromoModalOpen && (
              <div className="fixed inset-0 z-50 bg-[#171414]/60 flex items-center justify-center p-4">
                <form onSubmit={handleSavePromo} className="bg-white p-6 max-w-md w-full space-y-4 border border-[#B99462]">
                  <h3 className="font-serif text-xl text-[#171414]">New Privilege Discount Code</h3>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Code</label>
                    <input
                      type="text"
                      required
                      value={newPromo.code || ''}
                      onChange={(e) => setNewPromo({ ...newPromo, code: e.target.value.toUpperCase() })}
                      placeholder="e.g. VIP25"
                      className="w-full border p-2 text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-semibold block mb-1">Type</label>
                      <select
                        value={newPromo.discount_type}
                        onChange={(e) => setNewPromo({ ...newPromo, discount_type: e.target.value as any })}
                        className="w-full border p-2 text-xs"
                      >
                        <option value="percentage">Percentage (%)</option>
                        <option value="fixed">Fixed (₦ NGN)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1">Value</label>
                      <input
                        type="number"
                        required
                        value={newPromo.discount_value || 0}
                        onChange={(e) => setNewPromo({ ...newPromo, discount_value: Number(e.target.value) })}
                        className="w-full border p-2 text-xs"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={() => setIsPromoModalOpen(false)} className="px-4 py-2 border text-xs">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-[#7B1528] text-white text-xs font-semibold">Create Code</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

        {/* 6. DELIVERY ZONES TAB */}
        {tab === 'delivery' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-serif text-2xl font-medium text-[#171414]">Nigerian Delivery Tiers</h2>
                <p className="text-xs text-[#171414]/70">Configure white-glove courier fees across Nigerian territories.</p>
              </div>
              <button
                onClick={() => setIsZoneModalOpen(true)}
                className="px-4 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase inline-flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Zone</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {deliveryZones.map(zone => (
                <div key={zone.id} className="bg-white border border-[#B99462]/30 p-5 shadow-xs space-y-2">
                  <div className="flex justify-between items-start">
                    <strong className="font-serif text-base text-[#171414]">{zone.name}</strong>
                    <span className="font-serif text-base font-bold text-[#7B1528]">₦{zone.delivery_fee_ngn.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-[#171414]/70">{zone.description}</p>
                  <span className="text-[11px] text-[#B99462] block font-medium">Estimated: {zone.estimated_delivery_days}</span>
                </div>
              ))}
            </div>

            {/* Modal */}
            {isZoneModalOpen && (
              <div className="fixed inset-0 z-50 bg-[#171414]/60 flex items-center justify-center p-4">
                <form onSubmit={handleSaveZone} className="bg-white p-6 max-w-md w-full space-y-4 border border-[#B99462]">
                  <h3 className="font-serif text-xl text-[#171414]">New Delivery Zone</h3>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Zone Name</label>
                    <input
                      type="text"
                      required
                      value={newZone.name || ''}
                      onChange={(e) => setNewZone({ ...newZone, name: e.target.value })}
                      placeholder="e.g. Asaba & Delta State"
                      className="w-full border p-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold block mb-1">Fee (₦ NGN)</label>
                    <input
                      type="number"
                      required
                      value={newZone.delivery_fee_ngn || 4500}
                      onChange={(e) => setNewZone({ ...newZone, delivery_fee_ngn: Number(e.target.value) })}
                      className="w-full border p-2 text-xs"
                    />
                  </div>
                  <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={() => setIsZoneModalOpen(false)} className="px-4 py-2 border text-xs">Cancel</button>
                    <button type="submit" className="px-5 py-2 bg-[#7B1528] text-white text-xs font-semibold">Save Zone</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
