import React from 'react';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isFavorited = isInWishlist(product.id);

  return (
    <div 
      onClick={() => onSelect(product)}
      className="group flex flex-col bg-white border border-[#C58D50]/20 hover:border-[#7B1528]/50 transition-all duration-500 relative shadow-xs hover:shadow-xl cursor-pointer overflow-hidden transform hover:-translate-y-1"
    >
      {/* Product Image & Badges */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8EDE6]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col space-y-1.5 z-10 pointer-events-none">
          {product.isNewArrival && (
            <span className="bg-[#7B1528] text-white text-[9px] sm:text-[10px] font-semibold tracking-luxury uppercase px-2.5 py-1 shadow-sm">
              New Edit
            </span>
          )}
          {product.isBestseller && !product.isNewArrival && (
            <span className="bg-[#C58D50] text-white text-[9px] sm:text-[10px] font-semibold tracking-luxury uppercase px-2.5 py-1 shadow-sm">
              Curated Icon
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-all duration-300 z-20 ${
            isFavorited 
              ? 'bg-[#7B1528] text-white shadow-md scale-105' 
              : 'bg-white/85 text-[#292525] hover:bg-white hover:text-[#7B1528]'
          }`}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
        </button>

        {/* Subtle Quick View & Add to Cart Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#292525]/75 via-[#292525]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-2">
          <span className="py-1.5 px-3 bg-white/95 text-[#292525] text-[11px] font-semibold tracking-luxury uppercase shadow-sm flex items-center space-x-1 rounded-xs hover:text-[#7B1528] transition-colors">
            <Eye className="w-3.5 h-3.5 text-[#7B1528]" />
            <span>Details</span>
          </span>
          <span className="py-1.5 px-3 bg-[#7B1528] hover:bg-[#671C27] text-white text-[11px] font-semibold tracking-luxury uppercase shadow-sm flex items-center space-x-1 rounded-xs transition-colors">
            <ShoppingBag className="w-3.5 h-3.5 text-[#B99462]" />
            <span>Add to Cart</span>
          </span>
        </div>
      </div>

      {/* Product Information */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between space-y-2 bg-white">
        <div>
          <span className="text-[10px] uppercase tracking-luxury text-[#C58D50] font-semibold block mb-1">
            {product.category}
          </span>
          <h3 
            className="font-serif text-base sm:text-lg text-[#292525] group-hover:text-[#7B1528] transition-colors line-clamp-1 font-medium"
            title={product.name}
          >
            {product.name}
          </h3>
          <p className="text-sm font-semibold text-[#7B1528] font-sans mt-1">
            {product.priceFormatted}
          </p>
        </div>

        {/* Available Color Swatches & Sizes */}
        <div className="flex items-center justify-between pt-2 border-t border-[#292525]/5 text-xs text-[#292525]/60 font-light">
          <div className="flex items-center space-x-1.5" title="Available Colors">
            {product.colors.map((c, idx) => (
              <span
                key={idx}
                className="w-3 h-3 rounded-full border border-black/15"
                style={{ backgroundColor: c.hex }}
                title={c.name}
              />
            ))}
            <span className="text-[10px] pl-1 text-[#292525]/50">
              {product.colors.length} {product.colors.length === 1 ? 'tone' : 'tones'}
            </span>
          </div>

          <span className="text-[11px] text-[#292525]/60">
            {product.sizes[0] === 'One Size' ? 'Free Size' : `${product.sizes.length} sizes`}
          </span>
        </div>
      </div>
    </div>
  );
};
