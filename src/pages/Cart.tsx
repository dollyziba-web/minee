import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Trash2, Plus, Minus, ShieldCheck, Tag, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { DEFAULT_DELIVERY_ZONES } from '../services/storeService';

export const Cart: React.FC = () => {
  const {
    items,
    itemCount,
    subtotal,
    deliveryFee,
    discountAmount,
    total,
    selectedZone,
    appliedPromo,
    setSelectedZone,
    updateQuantity,
    removeItem,
    applyPromoCode,
    removePromoCode
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const navigate = useNavigate();

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    setIsApplying(true);
    const res = await applyPromoCode(promoInput.trim());
    setIsApplying(false);

    if (res.success) {
      setPromoMessage({ text: res.message, isError: false });
      setPromoInput('');
    } else {
      setPromoMessage({ text: res.message, isError: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header Breadcrumb */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-xs font-sans tracking-luxury uppercase text-[#B99462] mb-2">
            <Link to="/" className="hover:text-[#7B1528] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/gallery" className="hover:text-[#7B1528] transition-colors">Collection</Link>
            <span>/</span>
            <span className="text-[#171414]">Shopping Bag</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#171414] tracking-tight">
            Your Shopping Bag
          </h1>
          <p className="text-sm font-sans text-[#171414]/75 mt-1">
            Review your selected luxury pieces before proceeding to secure Paystack checkout.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-white border border-[#B99462]/30 p-12 sm:p-20 text-center rounded-xs shadow-xs max-w-2xl mx-auto space-y-5">
            <div className="w-20 h-20 rounded-full bg-[#7B1528]/5 border border-[#B99462]/30 flex items-center justify-center text-[#7B1528] mx-auto">
              <ShoppingBag className="w-9 h-9 stroke-[1.2]" />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-medium text-[#171414] uppercase tracking-wide">
                YOUR SHOPPING BAG IS WAITING TO BE DISCOVERED.
              </h2>
              <p className="text-sm text-[#171414]/70 max-w-md mx-auto leading-relaxed">
                Discover an exquisite selection of haute couture gowns, designer leather handbags, and handcrafted footwear.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md"
            >
              <span>EXPLORE THE COLLECTION</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left 7 Cols: Items Table */}
            <div className="lg:col-span-8 space-y-4">
              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs divide-y divide-[#7B1528]/10">
                <div className="pb-4 hidden sm:grid sm:grid-cols-12 text-xs font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                  <span className="sm:col-span-6">Curated Item</span>
                  <span className="sm:col-span-3 text-center">Quantity</span>
                  <span className="sm:col-span-3 text-right">Price</span>
                </div>

                {items.map((item) => (
                  <div key={item.id} className="py-6 first:pt-4 flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                    
                    {/* Item Info */}
                    <div className="sm:col-span-6 flex space-x-4 w-full">
                      <img
                        src={item.product.images[0]?.image_url || '/images/products/home_edit_rose_gown.jpg'}
                        alt={item.product.name}
                        className="w-20 h-28 object-cover object-top border border-[#B99462]/30 bg-[#F8EDE6] shrink-0"
                      />
                      <div className="flex flex-col justify-between py-1">
                        <div>
                          <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block mb-0.5">
                            {item.product.category_name}
                          </span>
                          <Link
                            to={`/products/${item.product.slug}`}
                            className="font-serif text-base font-medium text-[#171414] hover:text-[#7B1528] transition-colors line-clamp-1"
                          >
                            {item.product.name}
                          </Link>
                          <div className="flex items-center space-x-2 text-xs text-[#171414]/70 mt-1 font-sans">
                            <span>Size: <strong>{item.selected_size}</strong></span>
                            <span>•</span>
                            <span>Color: <strong>{item.selected_color}</strong></span>
                          </div>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="inline-flex items-center space-x-1.5 text-xs text-[#171414]/50 hover:text-red-700 transition-colors pt-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div className="sm:col-span-3 flex justify-center w-full sm:w-auto">
                      <div className="inline-flex items-center border border-[#7B1528]/25 bg-white rounded-xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-[#171414]/70 hover:text-[#7B1528] hover:bg-[#F8EDE6] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3.5 text-xs font-sans font-medium text-[#171414]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-[#171414]/70 hover:text-[#7B1528] hover:bg-[#F8EDE6] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Total Price */}
                    <div className="sm:col-span-3 text-right w-full sm:w-auto">
                      <div className="font-serif text-base font-semibold text-[#7B1528]">
                        ₦{(item.price_ngn * item.quantity).toLocaleString()}
                      </div>
                      <div className="text-[11px] text-[#171414]/50 font-sans">
                        ₦{item.price_ngn.toLocaleString()} each
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              {/* Delivery Zone Selector */}
              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-4">
                <div className="flex items-center space-x-2 text-[#7B1528]">
                  <Sparkles className="w-4 h-4 text-[#B99462]" />
                  <h3 className="font-serif text-lg font-medium text-[#171414]">
                    Select Delivery Destination in Nigeria
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {DEFAULT_DELIVERY_ZONES.map((zone) => (
                    <label
                      key={zone.id}
                      className={`p-3.5 border text-left cursor-pointer transition-all duration-200 block ${
                        selectedZone.id === zone.id
                          ? 'border-[#7B1528] bg-[#F8EDE6]/50 ring-1 ring-[#7B1528]'
                          : 'border-[#B99462]/30 hover:border-[#7B1528]/50 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="delivery_zone"
                        className="sr-only"
                        checked={selectedZone.id === zone.id}
                        onChange={() => setSelectedZone(zone)}
                      />
                      <div className="flex justify-between items-start">
                        <span className="font-sans text-xs font-semibold text-[#171414] block">
                          {zone.name}
                        </span>
                        <span className="font-serif text-xs font-bold text-[#7B1528]">
                          ₦{zone.delivery_fee_ngn.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#171414]/65 block mt-0.5">
                        {zone.estimated_delivery_days} • {zone.description}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

            </div>

            {/* Right 4 Cols: Order Summary & Checkout */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#B99462]/30 p-6 shadow-xs space-y-5">
                <h2 className="font-serif text-xl font-medium text-[#171414] border-b border-[#7B1528]/15 pb-3">
                  Order Summary
                </h2>

                {/* Subtotal, Delivery, Discount, Total */}
                <div className="space-y-3 text-xs font-sans">
                  <div className="flex justify-between text-[#171414]/80">
                    <span>Bag Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                    <span className="font-serif text-sm font-medium text-[#171414]">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between text-[#171414]/80">
                    <span>Estimated Shipping ({selectedZone.name.split(' ')[0]})</span>
                    <span className="font-serif text-sm font-medium text-[#171414]">
                      ₦{deliveryFee.toLocaleString()}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Privilege Code ({appliedPromo?.code})</span>
                      <span className="font-serif text-sm">
                        -₦{discountAmount.toLocaleString()}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-[#7B1528]/15 pt-3 flex justify-between items-center text-sm font-medium text-[#171414]">
                    <span className="font-serif text-base">Final Investment</span>
                    <span className="font-serif text-xl font-bold text-[#7B1528]">
                      ₦{total.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Promo Code Input */}
                <div className="pt-2">
                  {appliedPromo ? (
                    <div className="bg-[#F8EDE6] border border-[#B99462]/40 p-3 flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-xs text-[#7B1528]">
                        <Tag className="w-4 h-4" />
                        <span>Code <strong>{appliedPromo.code}</strong> applied!</span>
                      </div>
                      <button
                        onClick={removePromoCode}
                        className="text-xs text-red-700 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="space-y-2">
                      <label className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block">
                        Privilege Discount Code
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          placeholder="e.g. WELCOME10"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="flex-1 bg-[#F8EDE6]/50 border border-[#B99462]/40 px-3 py-2 text-xs text-[#171414] focus:outline-none focus:border-[#7B1528] uppercase tracking-wider font-sans"
                        />
                        <button
                          type="submit"
                          disabled={isApplying || !promoInput.trim()}
                          className="px-4 py-2 bg-[#171414] hover:bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase transition-colors disabled:opacity-50"
                        >
                          {isApplying ? 'Applying...' : 'Apply'}
                        </button>
                      </div>
                      {promoMessage && (
                        <p className={`text-[11px] ${promoMessage.isError ? 'text-red-600' : 'text-emerald-700'}`}>
                          {promoMessage.text}
                        </p>
                      )}
                    </form>
                  )}
                </div>

                {/* Checkout CTA Button */}
                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full py-4 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Paystack Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-2 text-[10px] text-[#171414]/70 pt-2 border-t border-[#7B1528]/10">
                  <ShieldCheck className="w-4 h-4 text-[#7B1528] shrink-0" />
                  <span>Secure 256-bit encrypted checkout powered by Paystack Nigeria</span>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
