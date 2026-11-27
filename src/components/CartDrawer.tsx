import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, ArrowRight, Trash2, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { 
    items, 
    itemCount, 
    subtotal, 
    isCartOpen, 
    setIsCartOpen, 
    updateQuantity, 
    removeItem 
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#171414]/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F8EDE6] shadow-2xl flex flex-col border-l border-[#B99462]/30 animate-slide-left">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#7B1528]/15 flex items-center justify-between bg-white">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-[#7B1528]/10 flex items-center justify-center text-[#7B1528]">
                <ShoppingBag className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#171414]">
                  Your Shopping Bag
                </h3>
                <span className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462]">
                  {itemCount} {itemCount === 1 ? 'Curated Piece' : 'Curated Pieces'}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-[#171414]/60 hover:text-[#7B1528] rounded-full hover:bg-[#7B1528]/5 transition-colors"
              aria-label="Close Shopping Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 divide-y divide-[#7B1528]/10">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#7B1528]/5 border border-[#B99462]/30 flex items-center justify-center text-[#7B1528]/60">
                  <ShoppingBag className="w-7 h-7 stroke-1" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-medium text-[#171414] uppercase tracking-wide">
                    YOUR SHOPPING BAG IS WAITING TO BE DISCOVERED.
                  </h4>
                  <p className="text-xs text-[#171414]/70 max-w-xs leading-relaxed">
                    Explore our exquisite fashion collections and select pieces tailored for memorable moments.
                  </p>
                </div>
                <Link
                  to="/gallery"
                  onClick={() => setIsCartOpen(false)}
                  className="mt-2 px-6 py-3 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md inline-flex items-center space-x-2"
                >
                  <span>EXPLORE THE COLLECTION</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex space-x-4">
                  {/* Thumbnail */}
                  <img
                    src={item.product.images[0]?.image_url || '/images/products/home_edit_rose_gown.jpg'}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover object-top border border-[#B99462]/30 bg-white shrink-0"
                  />

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <Link 
                          to={`/products/${item.product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="font-serif text-sm sm:text-base font-medium text-[#171414] hover:text-[#7B1528] transition-colors line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-[#171414]/40 hover:text-red-700 p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center space-x-3 text-[11px] text-[#171414]/75 mt-1 font-sans">
                        <span>Size: <strong className="text-[#171414]">{item.selected_size}</strong></span>
                        <span>•</span>
                        <span>Color: <strong className="text-[#171414]">{item.selected_color}</strong></span>
                      </div>

                      <div className="font-serif text-sm font-semibold text-[#7B1528] mt-1.5">
                        ₦{item.price_ngn.toLocaleString()}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center space-x-2.5 pt-2">
                      <div className="inline-flex items-center border border-[#7B1528]/25 bg-white rounded-xs">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-[#171414]/70 hover:text-[#7B1528] hover:bg-[#F8EDE6] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-sans font-medium text-[#171414]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 text-[#171414]/70 hover:text-[#7B1528] hover:bg-[#F8EDE6] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[11px] text-[#171414]/60 font-sans">
                        Subtotal: ₦{(item.price_ngn * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="p-5 sm:p-6 bg-white border-t border-[#7B1528]/15 space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-sans text-[#171414]/75">
                  <span>Bag Subtotal</span>
                  <span className="font-serif text-base font-semibold text-[#171414]">
                    ₦{subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[11px] font-sans text-[#B99462]">
                  <span>Delivery & Discounts</span>
                  <span>Calculated at Checkout</span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-[10px] text-[#171414]/70 bg-[#F8EDE6] p-2 rounded-xs border border-[#B99462]/30">
                <ShieldCheck className="w-4 h-4 text-[#7B1528] shrink-0" />
                <span>Protected Paystack Checkout • White-Glove Packaging</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  to="/cart"
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3 text-center border border-[#7B1528] text-[#7B1528] text-xs font-sans font-semibold tracking-luxury uppercase hover:bg-[#7B1528]/5 transition-colors"
                >
                  View Bag
                </Link>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                  className="w-full py-3 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-colors shadow-md flex items-center justify-center space-x-1.5"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
