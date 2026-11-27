import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  LogOut, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Truck, 
  ChevronRight, 
  Plus, 
  Trash2,
  ExternalLink,
  MessageCircle,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { storeService } from '../../services/storeService';
import { Order, Address, DBProduct } from '../../types/database';

export const CustomerDashboard: React.FC = () => {
  const { user, signOut, updateProfile } = useAuth();
  const { addItem } = useCart();
  const { wishlistIds, removeFromWishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const getActiveTab = () => {
    if (location.pathname.includes('/orders')) return 'orders';
    if (location.pathname.includes('/addresses')) return 'addresses';
    if (location.pathname.includes('/wishlist')) return 'wishlist';
    if (location.pathname.includes('/profile')) return 'overview';
    return searchParams.get('tab') || 'overview';
  };

  const activeTab = getActiveTab();

  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<DBProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Address Form Modal
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    recipient_name: '',
    phone: '',
    street_address: '',
    city: '',
    state: 'Lagos State',
    delivery_instructions: '',
    is_default: false
  });

  // Profile Edit
  const [profileName, setProfileName] = useState(user?.full_name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileSavedMsg, setProfileSavedMsg] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      // Load orders
      const userOrders = await storeService.getOrders(user.id);
      setOrders(userOrders);

      // Load addresses
      const userAddrs = storeService.getSavedAddresses(user.id);
      setAddresses(userAddrs);

      // Load wishlist products
      const allProds = await storeService.getProducts();
      const wishProds = allProds.filter(p => wishlistIds.includes(p.id));
      setWishlistProducts(wishProds);

      setProfileName(user.full_name);
      setProfilePhone(user.phone || '');
      setIsLoading(false);
    };

    loadData();
  }, [user, wishlistIds, navigate]);

  const handleTabChange = (tab: string) => {
    setSearchParams({ tab });
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    storeService.saveAddress(user.id, newAddr);
    setAddresses(storeService.getSavedAddresses(user.id));
    setIsAddingAddress(false);
    setNewAddr({
      recipient_name: '',
      phone: '',
      street_address: '',
      city: '',
      state: 'Lagos State',
      delivery_instructions: '',
      is_default: false
    });
  };

  const handleDeleteAddress = (id: string) => {
    if (!user) return;
    storeService.deleteAddress(user.id, id);
    setAddresses(storeService.getSavedAddresses(user.id));
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({ full_name: profileName, phone: profilePhone });
    setProfileSavedMsg(true);
    setTimeout(() => setProfileSavedMsg(false), 2500);
  };

  const handleMoveWishlistToCart = (prod: DBProduct) => {
    addItem(prod, prod.sizes[0] || 'Standard', prod.colors[0]?.name || 'Standard', 1);
    removeFromWishlist(prod.id);
  };

  const getFulfillmentStep = (status: Order['fulfillment_status']) => {
    switch (status) {
      case 'paid': return 1;
      case 'processing': return 2;
      case 'ready_for_dispatch': return 3;
      case 'shipped': return 4;
      case 'delivered': return 5;
      default: return 0;
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen bg-[#F8EDE6] flex items-center justify-center py-20">
        <div className="w-8 h-8 rounded-full border-2 border-[#7B1528] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Top Header Card */}
        <div className="bg-white border border-[#B99462]/30 p-6 sm:p-8 shadow-xs mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-full bg-[#7B1528] text-white flex items-center justify-center font-serif text-xl font-bold shadow-md">
              {user.full_name.charAt(0)}
            </div>
            <div>
              <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block">
                Zinat Luxe Private Client
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#171414] font-medium">
                Welcome, {user.full_name}
              </h1>
              <span className="text-xs text-[#171414]/65 font-sans">{user.email}</span>
            </div>
          </div>

          <button
            onClick={() => {
              signOut();
              navigate('/');
            }}
            className="inline-flex items-center space-x-2 text-xs font-sans tracking-luxury uppercase text-[#7B1528] border border-[#7B1528] px-4 py-2 hover:bg-[#7B1528] hover:text-white transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Layout with Sidebar Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Sidebar */}
          <div className="lg:col-span-3 bg-white border border-[#B99462]/30 p-3 shadow-xs space-y-1">
            <button
              onClick={() => handleTabChange('overview')}
              className={`w-full flex items-center justify-between p-3 text-xs font-sans font-medium transition-colors ${
                activeTab === 'overview' 
                  ? 'bg-[#7B1528] text-white' 
                  : 'text-[#171414] hover:bg-[#F8EDE6]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <User className="w-4 h-4" />
                <span>Overview</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => handleTabChange('orders')}
              className={`w-full flex items-center justify-between p-3 text-xs font-sans font-medium transition-colors ${
                activeTab === 'orders' 
                  ? 'bg-[#7B1528] text-white' 
                  : 'text-[#171414] hover:bg-[#F8EDE6]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Package className="w-4 h-4" />
                <span>My Acquisitions ({orders.length})</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => handleTabChange('addresses')}
              className={`w-full flex items-center justify-between p-3 text-xs font-sans font-medium transition-colors ${
                activeTab === 'addresses' 
                  ? 'bg-[#7B1528] text-white' 
                  : 'text-[#171414] hover:bg-[#F8EDE6]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4" />
                <span>Saved Addresses ({addresses.length})</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>

            <button
              onClick={() => handleTabChange('wishlist')}
              className={`w-full flex items-center justify-between p-3 text-xs font-sans font-medium transition-colors ${
                activeTab === 'wishlist' 
                  ? 'bg-[#7B1528] text-white' 
                  : 'text-[#171414] hover:bg-[#F8EDE6]'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Heart className="w-4 h-4" />
                <span>Wishlist ({wishlistProducts.length})</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>

          {/* Main Tab Content */}
          <div className="lg:col-span-9 space-y-6">
            
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Metrics Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white border border-[#B99462]/30 p-5 shadow-xs">
                    <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                      Total Orders
                    </span>
                    <strong className="font-serif text-3xl text-[#171414] block mt-1">
                      {orders.length}
                    </strong>
                    <span className="text-[11px] text-[#171414]/60">All-time boutique history</span>
                  </div>

                  <div className="bg-white border border-[#B99462]/30 p-5 shadow-xs">
                    <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                      Active Shipments
                    </span>
                    <strong className="font-serif text-3xl text-[#7B1528] block mt-1">
                      {orders.filter(o => o.fulfillment_status !== 'delivered' && o.fulfillment_status !== 'cancelled').length}
                    </strong>
                    <span className="text-[11px] text-emerald-700 font-medium">In White-Glove Dispatch</span>
                  </div>

                  <div className="bg-white border border-[#B99462]/30 p-5 shadow-xs">
                    <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                      Saved Wishlist Pieces
                    </span>
                    <strong className="font-serif text-3xl text-[#171414] block mt-1">
                      {wishlistProducts.length}
                    </strong>
                    <span className="text-[11px] text-[#171414]/60">Available for acquisition</span>
                  </div>
                </div>

                {/* Latest Order Highlight */}
                {orders.length > 0 ? (
                  <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
                    <div className="flex justify-between items-center border-b border-[#7B1528]/15 pb-3">
                      <div>
                        <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] block">
                          Latest Order Activity
                        </span>
                        <h3 className="font-serif text-lg font-medium text-[#171414]">
                          Order {orders[0].order_number}
                        </h3>
                      </div>
                      <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs px-2.5 py-1 font-semibold uppercase tracking-wider">
                        {orders[0].fulfillment_status.replace(/_/g, ' ')}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="py-2">
                      <div className="grid grid-cols-5 text-center text-[10px] font-sans font-medium text-[#171414]/80 mb-2">
                        <span>Paid</span>
                        <span>Processing</span>
                        <span>Ready</span>
                        <span>Shipped</span>
                        <span>Delivered</span>
                      </div>
                      <div className="w-full bg-[#F8EDE6] h-2 rounded-full overflow-hidden flex">
                        <div 
                          className="bg-[#7B1528] h-full transition-all duration-500"
                          style={{ width: `${(getFulfillmentStep(orders[0].fulfillment_status) / 5) * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-xs pt-2">
                      <span className="text-[#171414]/70">
                        {orders[0].items.length} {orders[0].items.length === 1 ? 'item' : 'items'} • Total: <strong>₦{orders[0].total_amount_ngn.toLocaleString()}</strong>
                      </span>
                      <button
                        onClick={() => handleTabChange('orders')}
                        className="text-[#7B1528] font-semibold hover:underline inline-flex items-center space-x-1"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-[#B99462]/30 p-8 text-center space-y-3">
                    <p className="font-serif text-lg text-[#171414]">No Previous Orders Found</p>
                    <Link
                      to="/gallery"
                      className="inline-block px-6 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                    >
                      Start Shopping
                    </Link>
                  </div>
                )}

                {/* Profile Edit */}
                <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
                  <h3 className="font-serif text-lg font-medium text-[#171414] border-b border-[#7B1528]/15 pb-2">
                    Personal Information
                  </h3>
                  <form onSubmit={handleUpdateProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs text-[#171414]"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs text-[#171414]"
                      />
                    </div>
                    <div className="sm:col-span-2 flex items-center space-x-3">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase hover:bg-[#671C27] transition-colors"
                      >
                        Save Profile Changes
                      </button>
                      {profileSavedMsg && (
                        <span className="text-xs text-emerald-700 font-medium">Changes saved successfully.</span>
                      )}
                    </div>
                  </form>
                </div>

              </div>
            )}

            {/* 2. ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#171414]">
                  Acquisition History
                </h2>

                {orders.length === 0 ? (
                  <div className="bg-white border border-[#B99462]/30 p-12 text-center space-y-3">
                    <p className="font-serif text-xl text-[#171414]">You have not placed any orders yet.</p>
                    <Link
                      to="/gallery"
                      className="inline-block px-6 py-3 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                    >
                      Explore the Gallery
                    </Link>
                  </div>
                ) : (
                  orders.map(order => (
                    <div key={order.id} className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#7B1528]/15 pb-3 gap-2">
                        <div>
                          <span className="font-serif text-lg font-semibold text-[#7B1528] block">
                            {order.order_number}
                          </span>
                          <span className="text-[11px] text-[#171414]/60 font-sans">
                            Placed on {new Date(order.created_at).toLocaleDateString('en-NG', { dateStyle: 'long' })}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] px-2.5 py-1 font-semibold uppercase">
                            {order.fulfillment_status.replace(/_/g, ' ')}
                          </span>
                        </div>
                      </div>

                      {/* Line Items */}
                      <div className="divide-y divide-[#7B1528]/10 text-xs">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="py-3 flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              {item.product_image_url && (
                                <img
                                  src={item.product_image_url}
                                  alt={item.product_name}
                                  className="w-12 h-14 object-cover object-top border border-[#B99462]/30"
                                />
                              )}
                              <div>
                                <strong className="font-medium text-[#171414] block">{item.product_name}</strong>
                                <span className="text-[#171414]/60 text-[11px]">
                                  {item.variant_size} • {item.variant_color} • Qty: {item.quantity}
                                </span>
                              </div>
                            </div>
                            <span className="font-serif font-bold text-[#7B1528]">
                              ₦{item.line_total_ngn.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Footer Summary */}
                      <div className="bg-[#F8EDE6]/50 p-4 border border-[#B99462]/20 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs gap-3">
                        <div>
                          <span className="text-[#171414]/70 block">
                            Shipped To: <strong>{order.shipping_address.recipient_name}</strong> ({order.shipping_address.city})
                          </span>
                          {order.tracking_number && (
                            <span className="text-emerald-800 font-medium block mt-0.5">
                              Tracking Code: {order.tracking_number}
                            </span>
                          )}
                        </div>

                        <div className="text-right">
                          <span className="text-[#171414]/70 block">Total:</span>
                          <strong className="font-serif text-lg text-[#7B1528]">
                            ₦{order.total_amount_ngn.toLocaleString()}
                          </strong>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* 3. ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="font-serif text-2xl font-medium text-[#171414]">
                    Saved Delivery Addresses
                  </h2>
                  <button
                    onClick={() => setIsAddingAddress(!isAddingAddress)}
                    className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Address</span>
                  </button>
                </div>

                {/* Add Address Form */}
                {isAddingAddress && (
                  <form onSubmit={handleSaveAddress} className="bg-white border border-[#7B1528] p-6 shadow-md space-y-4">
                    <h3 className="font-serif text-lg font-medium text-[#171414]">New Delivery Destination</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">Recipient Name</label>
                        <input
                          type="text"
                          required
                          value={newAddr.recipient_name}
                          onChange={(e) => setNewAddr({ ...newAddr, recipient_name: e.target.value })}
                          className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={newAddr.phone}
                          onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                          className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">Street Address</label>
                        <input
                          type="text"
                          required
                          value={newAddr.street_address}
                          onChange={(e) => setNewAddr({ ...newAddr, street_address: e.target.value })}
                          className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">City</label>
                        <input
                          type="text"
                          required
                          value={newAddr.city}
                          onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                          className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">State</label>
                        <select
                          value={newAddr.state}
                          onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                          className="w-full bg-[#F8EDE6]/40 border border-[#B99462]/40 px-3 py-2 text-xs"
                        >
                          <option value="Lagos State">Lagos State</option>
                          <option value="Abuja FCT">Abuja FCT</option>
                          <option value="Rivers State">Rivers State</option>
                          <option value="Oyo State">Oyo State</option>
                          <option value="Other Nigerian State">Other Nigerian State</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex space-x-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                      >
                        Save Address
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddingAddress(false)}
                        className="px-4 py-2.5 border border-[#171414]/30 text-xs text-[#171414]"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {/* Address Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map(addr => (
                    <div key={addr.id} className="bg-white border border-[#B99462]/30 p-5 shadow-xs relative space-y-2">
                      {addr.is_default && (
                        <span className="bg-[#7B1528] text-white text-[9px] font-semibold uppercase tracking-luxury px-2 py-0.5">
                          Default Destination
                        </span>
                      )}
                      <h4 className="font-serif text-lg font-medium text-[#171414]">{addr.recipient_name}</h4>
                      <p className="text-xs text-[#171414]/75 leading-relaxed">
                        {addr.street_address}<br />
                        {addr.city}, {addr.state}<br />
                        Phone: {addr.phone}
                      </p>
                      <div className="pt-2 border-t border-[#7B1528]/10 flex justify-end">
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-xs text-red-700 hover:underline flex items-center space-x-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#171414]">
                  Saved Luxury Wishlist
                </h2>

                {wishlistProducts.length === 0 ? (
                  <div className="bg-white border border-[#B99462]/30 p-12 text-center space-y-3">
                    <p className="font-serif text-xl text-[#171414]">Your wishlist is currently empty.</p>
                    <Link
                      to="/gallery"
                      className="inline-block px-6 py-3 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
                    >
                      Browse Boutique Pieces
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistProducts.map(prod => (
                      <div key={prod.id} className="bg-white border border-[#B99462]/30 p-4 space-y-3 group">
                        <div className="relative h-64 overflow-hidden bg-[#F8EDE6]">
                          <img
                            src={prod.images[0]?.image_url}
                            alt={prod.name}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div>
                          <span className="text-[10px] font-sans uppercase tracking-luxury text-[#B99462] block">
                            {prod.category_name}
                          </span>
                          <h4 className="font-serif text-base font-medium text-[#171414] truncate">
                            {prod.name}
                          </h4>
                          <span className="font-serif text-base font-bold text-[#7B1528] block mt-1">
                            ₦{prod.price_ngn.toLocaleString()}
                          </span>
                        </div>
                        <div className="space-y-2 pt-2">
                          <button
                            onClick={() => handleMoveWishlistToCart(prod)}
                            className="w-full py-2 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase hover:bg-[#671C27] transition-colors"
                          >
                            Add to Cart
                          </button>
                          <button
                            onClick={() => removeFromWishlist(prod.id)}
                            className="w-full py-1 text-center text-xs text-[#171414]/50 hover:text-red-700 transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
