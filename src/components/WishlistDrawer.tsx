import React from 'react';
import { X, Heart, Trash2, ArrowRight, MessageCircle } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../types';
import { Link } from 'react-router-dom';

interface WishlistDrawerProps {
  onSelectProduct: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ onSelectProduct }) => {
  const { 
    isWishlistOpen, 
    setIsWishlistOpen, 
    wishlistProducts, 
    toggleWishlist, 
    clearWishlist 
  } = useWishlist();

  if (!isWishlistOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-luxe-black/60 backdrop-blur-sm animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-luxe-ivory shadow-2xl flex flex-col border-l border-luxe-gold/30">
          
          {/* Header */}
          <div className="p-6 border-b border-luxe-black/10 flex items-center justify-between bg-luxe-ivory">
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-luxe-burgundy fill-current" />
              <h2 className="font-serif text-xl font-medium tracking-wide text-luxe-black">
                Saved Wishlist ({wishlistProducts.length})
              </h2>
            </div>
            <button
              onClick={() => setIsWishlistOpen(false)}
              className="p-1.5 text-luxe-black hover:text-luxe-burgundy transition-colors"
              aria-label="Close wishlist"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-luxe-blush/30 flex items-center justify-center text-luxe-burgundy">
                  <Heart className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-xl text-luxe-black font-medium">Your Wishlist is Empty</h3>
                <p className="text-xs text-luxe-black/70 max-w-xs font-light">
                  Save your favourite couture gowns, tailored sets, handbags and heels while browsing the boutique.
                </p>
                <Link
                  to="/gallery"
                  onClick={() => setIsWishlistOpen(false)}
                  className="mt-4 px-6 py-2.5 bg-luxe-burgundy text-luxe-ivory text-xs font-semibold tracking-luxury uppercase hover:bg-luxe-burgundyLight transition-colors"
                >
                  Explore Collection
                </Link>
              </div>
            ) : (
              wishlistProducts.map((product) => (
                <div 
                  key={product.id}
                  className="flex space-x-4 p-3 bg-luxe-white border border-luxe-black/10 hover:border-luxe-gold/50 transition-all shadow-sm"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-24 object-cover object-center flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      onSelectProduct(product);
                      setIsWishlistOpen(false);
                    }}
                  />
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div>
                      <span className="text-[9px] uppercase tracking-luxury text-luxe-gold font-semibold block">
                        {product.category}
                      </span>
                      <h4 
                        onClick={() => {
                          onSelectProduct(product);
                          setIsWishlistOpen(false);
                        }}
                        className="font-serif text-sm font-medium text-luxe-black hover:text-luxe-burgundy cursor-pointer line-clamp-1"
                      >
                        {product.name}
                      </h4>
                      <p className="text-xs font-semibold text-luxe-burgundy mt-1">
                        {product.priceFormatted}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => {
                          onSelectProduct(product);
                          setIsWishlistOpen(false);
                        }}
                        className="text-[11px] text-luxe-gold hover:text-luxe-goldDark font-semibold tracking-wider uppercase flex items-center space-x-1"
                      >
                        <span>Select & Order</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="text-luxe-black/40 hover:text-red-600 transition-colors p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer of Drawer */}
          {wishlistProducts.length > 0 && (
            <div className="p-6 border-t border-luxe-black/10 bg-luxe-white/60 space-y-3">
              <div className="flex justify-between text-xs text-luxe-black/70">
                <span>Total Saved Pieces:</span>
                <span className="font-semibold text-luxe-black">{wishlistProducts.length} items</span>
              </div>
              <button
                onClick={() => {
                  setIsWishlistOpen(false);
                  window.location.href = '/gallery';
                }}
                className="w-full py-3 bg-luxe-burgundy text-luxe-ivory text-xs font-semibold tracking-luxury uppercase hover:bg-luxe-burgundyLight transition-colors flex items-center justify-center space-x-2"
              >
                <span>View In Boutique Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={clearWishlist}
                className="w-full text-center text-[11px] text-luxe-black/50 hover:text-red-700 py-1 transition-colors"
              >
                Clear All Saved Items
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
