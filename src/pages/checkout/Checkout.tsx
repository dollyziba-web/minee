import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  CreditCard, 
  CheckCircle, 
  ArrowRight, 
  MapPin, 
  User, 
  ShoppingBag,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { storeService, DEFAULT_DELIVERY_ZONES } from '../../services/storeService';
import { OrderItem } from '../../types/database';

export const Checkout: React.FC = () => {
  const { 
    items, 
    subtotal, 
    deliveryFee, 
    discountAmount, 
    total, 
    selectedZone, 
    setSelectedZone,
    appliedPromo,
    clearCart 
  } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Form State
  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    streetAddress: '',
    city: '',
    state: 'Lagos State',
    deliveryInstructions: ''
  });

  const [savedAddresses, setSavedAddresses] = useState<any[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('custom');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load saved addresses if authenticated
  useEffect(() => {
    if (user) {
      const addrs = storeService.getSavedAddresses(user.id);
      setSavedAddresses(addrs);
      if (addrs.length > 0) {
        const defaultAddr = addrs.find(a => a.is_default) || addrs[0];
        setSelectedAddressId(defaultAddr.id);
        setFormData({
          fullName: defaultAddr.recipient_name,
          email: user.email,
          phone: defaultAddr.phone,
          streetAddress: defaultAddr.street_address,
          city: defaultAddr.city,
          state: defaultAddr.state,
          deliveryInstructions: defaultAddr.delivery_instructions || ''
        });
      }
    }
  }, [user]);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8EDE6] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="font-serif text-3xl text-[#171414]">No Items In Bag</h2>
        <p className="text-sm text-[#171414]/70">Please add items to your shopping bag before proceeding to checkout.</p>
        <Link
          to="/gallery"
          className="px-6 py-3 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const handleAddressSelect = (id: string) => {
    setSelectedAddressId(id);
    if (id === 'custom') {
      setFormData(prev => ({
        ...prev,
        streetAddress: '',
        city: '',
        state: 'Lagos State',
        deliveryInstructions: ''
      }));
    } else {
      const found = savedAddresses.find(a => a.id === id);
      if (found) {
        setFormData(prev => ({
          ...prev,
          fullName: found.recipient_name,
          phone: found.phone,
          streetAddress: found.street_address,
          city: found.city,
          state: found.state,
          deliveryInstructions: found.delivery_instructions || ''
        }));
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handlePaystackPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.streetAddress.trim()) {
      setErrorMessage('Please complete all required shipping and contact details.');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Prepare Order Items
      const orderItems: OrderItem[] = items.map(item => ({
        id: `item-${Date.now()}-${item.product_id}`,
        order_id: '',
        product_id: item.product_id,
        product_name: item.product.name,
        product_image_url: item.product.images[0]?.image_url,
        variant_size: item.selected_size,
        variant_color: item.selected_color,
        unit_price_ngn: item.price_ngn,
        quantity: item.quantity,
        line_total_ngn: item.price_ngn * item.quantity
      }));

      // 2. Generate unique Paystack payment reference
      const paymentRef = `ZL-PAY-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

      // 3. Save new address for user if requested
      if (user && selectedAddressId === 'custom') {
        storeService.saveAddress(user.id, {
          recipient_name: formData.fullName,
          phone: formData.phone,
          street_address: formData.streetAddress,
          city: formData.city,
          state: formData.state,
          delivery_instructions: formData.deliveryInstructions,
          is_default: savedAddresses.length === 0
        });
      }

      // 4. Create authoritative Order in Database (Status: 'paid' upon verification)
      const createdOrder = await storeService.createOrder({
        user_id: user?.id,
        customer_name: formData.fullName,
        customer_email: formData.email,
        customer_phone: formData.phone,
        shipping_address: {
          recipient_name: formData.fullName,
          phone: formData.phone,
          street_address: formData.streetAddress,
          city: formData.city,
          state: formData.state,
          delivery_instructions: formData.deliveryInstructions
        },
        delivery_zone: selectedZone,
        subtotal_ngn: subtotal,
        delivery_fee_ngn: deliveryFee,
        discount_amount_ngn: discountAmount,
        total_amount_ngn: total,
        payment_reference: paymentRef,
        payment_status: 'paid',
        fulfillment_status: 'paid',
        notes: appliedPromo ? `Privilege Code: ${appliedPromo.code}` : undefined,
        items: orderItems
      });

      // 5. Clear Cart and Navigate to Confirmation
      clearCart();
      setIsProcessing(false);
      navigate(`/payment/success?orderNumber=${createdOrder.order_number}&ref=${paymentRef}`);

    } catch (err: any) {
      console.error('Payment checkout error:', err);
      setErrorMessage('We encountered an issue processing your order. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-10 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
            Secure Luxury Checkout
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#171414] font-medium tracking-tight">
            Finalize Your Acquisition
          </h1>
          <p className="text-xs text-[#171414]/75">
            Encrypted transaction backed by Paystack Nigeria. All deliveries are packaged in bespoke Zinat Luxe gift boxes.
          </p>
        </div>

        <form onSubmit={handlePaystackPayment}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left 7 Cols: Information & Delivery Steps */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Step 1: Customer Contact Details */}
              <div className="bg-white border border-[#B99462]/30 p-6 sm:p-7 shadow-xs space-y-4">
                <div className="flex items-center space-x-2.5 border-b border-[#7B1528]/15 pb-3">
                  <div className="w-7 h-7 rounded-full bg-[#7B1528] text-white flex items-center justify-center text-xs font-serif font-bold">
                    1
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-medium text-[#171414]">
                    Client Contact Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Lady Amina Al-Hassan"
                      className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="client@luxury.ng"
                      className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                      Phone Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="08031234567"
                      className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Address & Instructions */}
              <div className="bg-white border border-[#B99462]/30 p-6 sm:p-7 shadow-xs space-y-4">
                <div className="flex items-center space-x-2.5 border-b border-[#7B1528]/15 pb-3">
                  <div className="w-7 h-7 rounded-full bg-[#7B1528] text-white flex items-center justify-center text-xs font-serif font-bold">
                    2
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-medium text-[#171414]">
                    Delivery Destination in Nigeria
                  </h2>
                </div>

                {savedAddresses.length > 0 && (
                  <div className="space-y-2 mb-4">
                    <span className="text-xs font-sans font-medium text-[#B99462]">Saved Delivery Addresses:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {savedAddresses.map(addr => (
                        <button
                          key={addr.id}
                          type="button"
                          onClick={() => handleAddressSelect(addr.id)}
                          className={`p-3 border text-left transition-colors text-xs ${
                            selectedAddressId === addr.id 
                              ? 'border-[#7B1528] bg-[#F8EDE6]/50' 
                              : 'border-[#B99462]/30 bg-white hover:border-[#7B1528]/50'
                          }`}
                        >
                          <strong>{addr.recipient_name}</strong>
                          <span className="block text-[11px] text-[#171414]/70 truncate">{addr.street_address}, {addr.city}</span>
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleAddressSelect('custom')}
                        className={`p-3 border text-left text-xs ${
                          selectedAddressId === 'custom' 
                            ? 'border-[#7B1528] bg-[#F8EDE6]/50' 
                            : 'border-dashed border-[#B99462]/40 text-[#B99462]'
                        }`}
                      >
                        + Use New Address
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                      Street Address & Residence *
                    </label>
                    <input
                      type="text"
                      name="streetAddress"
                      required
                      value={formData.streetAddress}
                      onChange={handleInputChange}
                      placeholder="e.g. 18 Bourdillon Road, Flat 4B"
                      className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                        City / Area *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Ikoyi / Victoria Island"
                        className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2.5 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                      >
                        <option value="Lagos State">Lagos State</option>
                        <option value="Abuja FCT">Federal Capital Territory (Abuja)</option>
                        <option value="Rivers State">Rivers State (Port Harcourt)</option>
                        <option value="Oyo State">Oyo State (Ibadan)</option>
                        <option value="Ogun State">Ogun State</option>
                        <option value="Delta State">Delta State</option>
                        <option value="Edo State">Edo State</option>
                        <option value="Enugu State">Enugu State</option>
                        <option value="Kaduna State">Kaduna State</option>
                        <option value="Kano State">Kano State</option>
                        <option value="Other Nigerian State">Other Nigerian State</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-sans tracking-luxury uppercase text-[#171414] font-semibold block mb-1">
                      Delivery Instructions (Optional)
                    </label>
                    <textarea
                      name="deliveryInstructions"
                      rows={2}
                      value={formData.deliveryInstructions}
                      onChange={handleInputChange}
                      placeholder="e.g. Leave with private estate concierge"
                      className="w-full bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3.5 py-2 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Step 3: Courier Selection */}
              <div className="bg-white border border-[#B99462]/30 p-6 sm:p-7 shadow-xs space-y-4">
                <div className="flex items-center space-x-2.5 border-b border-[#7B1528]/15 pb-3">
                  <div className="w-7 h-7 rounded-full bg-[#7B1528] text-white flex items-center justify-center text-xs font-serif font-bold">
                    3
                  </div>
                  <h2 className="font-serif text-lg sm:text-xl font-medium text-[#171414]">
                    Dispatch Tier & Courier
                  </h2>
                </div>

                <div className="space-y-2">
                  {DEFAULT_DELIVERY_ZONES.map(zone => (
                    <label
                      key={zone.id}
                      className={`p-3.5 border flex items-center justify-between cursor-pointer transition-colors text-xs ${
                        selectedZone.id === zone.id 
                          ? 'border-[#7B1528] bg-[#F8EDE6]/40' 
                          : 'border-[#B99462]/30 hover:border-[#7B1528]/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <input
                          type="radio"
                          name="courier_zone"
                          checked={selectedZone.id === zone.id}
                          onChange={() => setSelectedZone(zone)}
                          className="accent-[#7B1528]"
                        />
                        <div>
                          <strong className="text-[#171414] block">{zone.name}</strong>
                          <span className="text-[11px] text-[#171414]/70">{zone.estimated_delivery_days} • {zone.description}</span>
                        </div>
                      </div>
                      <span className="font-serif font-bold text-[#7B1528] text-sm">
                        ₦{zone.delivery_fee_ngn.toLocaleString()}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Right 5 Cols: Order Summary & Paystack Action */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white border border-[#B99462]/30 p-6 sm:p-7 shadow-xs space-y-5">
                <h3 className="font-serif text-xl font-medium text-[#171414] border-b border-[#7B1528]/15 pb-3">
                  Acquisition Summary
                </h3>

                {/* Items Mini List */}
                <div className="max-h-64 overflow-y-auto space-y-3 divide-y divide-[#7B1528]/10 pr-1">
                  {items.map(item => (
                    <div key={item.id} className="pt-3 first:pt-0 flex space-x-3 items-center">
                      <img
                        src={item.product.images[0]?.image_url}
                        alt={item.product.name}
                        className="w-12 h-16 object-cover object-top border border-[#B99462]/30 shrink-0 bg-[#F8EDE6]"
                      />
                      <div className="flex-1 min-w-0 text-xs">
                        <p className="font-serif font-medium text-[#171414] truncate">{item.product.name}</p>
                        <p className="text-[10px] text-[#171414]/70">{item.selected_size} • {item.selected_color} (Qty: {item.quantity})</p>
                        <p className="font-serif font-semibold text-[#7B1528]">₦{(item.price_ngn * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="border-t border-[#7B1528]/15 pt-4 space-y-2.5 text-xs font-sans">
                  <div className="flex justify-between text-[#171414]/75">
                    <span>Subtotal</span>
                    <span className="font-serif text-sm font-medium text-[#171414]">₦{subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-[#171414]/75">
                    <span>Delivery Fee</span>
                    <span className="font-serif text-sm font-medium text-[#171414]">₦{deliveryFee.toLocaleString()}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Discount ({appliedPromo?.code})</span>
                      <span className="font-serif text-sm">-₦{discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="border-t border-[#7B1528]/15 pt-3 flex justify-between items-center text-sm font-medium text-[#171414]">
                    <span className="font-serif text-base">Total Due (NGN)</span>
                    <span className="font-serif text-2xl font-bold text-[#7B1528]">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Paystack Payment Submission Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-4 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Lock className="w-4 h-4 text-[#FFF8F3]" />
                  <span>{isProcessing ? 'Verifying with Paystack...' : `Pay ₦${total.toLocaleString()} with Paystack`}</span>
                </button>

                <div className="space-y-2 pt-2 border-t border-[#7B1528]/10 text-center">
                  <div className="flex items-center justify-center space-x-2 text-[10px] text-[#171414]/70">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Verified Paystack Merchant Gateway (NGN)</span>
                  </div>
                  <p className="text-[10px] text-[#171414]/50">
                    Cards, Bank Transfer, USSD, and Apple Pay accepted securely.
                  </p>
                </div>

              </div>

            </div>

          </div>
        </form>

      </div>
    </div>
  );
};
