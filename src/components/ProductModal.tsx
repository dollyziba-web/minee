import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Heart, MessageCircle, Check, ShieldCheck, Truck, Sparkles, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { generateWhatsAppOrderUrl } from '../utils/whatsapp';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const navigate = useNavigate();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { addItem } = useCart();
  
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string>('');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      if (product.sizes.length === 1) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize('');
      }

      if (product.colors.length === 1) {
        setSelectedColor(product.colors[0].name);
      } else {
        setSelectedColor('');
      }

      setQuantity(1);
      setValidationError('');
    }
  }, [product]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setValidationError('Please select your preferred size before adding to cart.');
      return;
    }
    if (!selectedColor) {
      setValidationError('Please select your preferred colour before adding to cart.');
      return;
    }

    setValidationError('');
    // Map to DBProduct shape
    const dbProduct = {
      id: product.id,
      name: product.name,
      slug: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      sku: product.sku,
      description: product.description,
      fabric_details: product.fabricDetails,
      styling_notes: product.stylingNotes,
      price_ngn: product.price,
      stock_quantity: 10,
      is_new_arrival: !!product.isNewArrival,
      is_bestseller: !!product.isBestseller,
      is_featured: false,
      is_published: true,
      category_name: product.category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      images: [
        { id: '1', product_id: product.id, image_url: product.image, alt_text: product.name, display_order: 1, is_primary: true }
      ],
      variants: [],
      colors: product.colors,
      sizes: product.sizes
    };

    addItem(dbProduct, selectedSize, selectedColor, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 1200);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (product.sizes.length > 0 && !selectedSize) {
      setValidationError('Please select an atelier size before proceeding to checkout.');
      return;
    }
    const dbProduct = {
      id: product.id,
      name: product.name,
      slug: product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      sku: product.sku,
      category_id: 'cat_1',
      description: product.description,
      composition: 'Haute couture luxury fabric',
      care_instructions: 'Specialist dry clean only',
      price_ngn: product.price,
      stock_quantity: 15,
      is_new_arrival: !!product.isNewArrival,
      is_bestseller: !!product.isBestseller,
      is_featured: false,
      is_published: true,
      category_name: product.category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      images: [
        { id: '1', product_id: product.id, image_url: product.image, alt_text: product.name, display_order: 1, is_primary: true }
      ],
      variants: [],
      colors: product.colors,
      sizes: product.sizes
    };

    addItem(dbProduct, selectedSize || 'Standard', selectedColor || 'Standard', quantity);
    onClose();
    navigate('/checkout');
  };

  const handleOrderWhatsApp = () => {
    if (!selectedSize) {
      setValidationError('Please select your preferred size before placing your WhatsApp order.');
      return;
    }
    if (!selectedColor) {
      setValidationError('Please select your preferred colour before placing your WhatsApp order.');
      return;
    }

    setValidationError('');
    const url = generateWhatsAppOrderUrl({
      productName: product.name,
      price: product.priceFormatted,
      size: selectedSize,
      color: selectedColor,
      quantity: quantity
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-luxe-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fade-in">
      <div 
        className="relative bg-luxe-ivory w-full max-w-4xl border border-luxe-gold/40 shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 text-luxe-black hover:text-luxe-burgundy bg-luxe-white/80 hover:bg-luxe-white rounded-full transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto md:overflow-visible">
          {/* Left Column: Product Image */}
          <div className="relative aspect-[3/4] md:h-full w-full bg-luxe-white flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-luxe-black/10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {/* Wishlist toggle badge */}
            <button
              onClick={() => toggleWishlist(product.id)}
              className={`absolute top-4 left-4 p-2.5 rounded-full backdrop-blur-sm shadow-md transition-all ${
                isFavorited 
                  ? 'bg-luxe-burgundy text-luxe-ivory' 
                  : 'bg-luxe-white/90 text-luxe-black hover:text-luxe-burgundy'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Right Column: Product Details & WhatsApp Ordering */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6 overflow-y-auto max-h-[85vh]">
            <div>
              {/* Category & SKU */}
              <div className="flex items-center justify-between text-xs tracking-luxury uppercase text-luxe-gold font-semibold mb-1">
                <span>{product.category}</span>
                <span className="text-luxe-black/50 text-[10px] font-mono">{product.sku}</span>
              </div>

              {/* Title & Price */}
              <h2 className="font-serif text-2xl sm:text-3xl text-luxe-black font-medium leading-snug">
                {product.name}
              </h2>
              <p className="text-xl font-bold text-luxe-burgundy mt-2 font-sans">
                {product.priceFormatted}
              </p>

              {/* In stock badge */}
              <div className="mt-3 inline-flex items-center space-x-1.5 text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="font-medium">In Stock — Curated for Immediate Dispatch</span>
              </div>

              {/* Description */}
              <p className="text-sm text-luxe-black/80 mt-4 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Fabric & Care */}
              <div className="mt-4 pt-3 border-t border-luxe-black/10 text-xs text-luxe-black/70 space-y-1">
                <p><span className="font-semibold text-luxe-black">Fabric:</span> {product.fabricDetails}</p>
                <p><span className="font-semibold text-luxe-black">Styling Notes:</span> {product.stylingNotes}</p>
              </div>

              {/* Color Selection */}
              <div className="mt-6">
                <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-2">
                  Select Colour: <span className="text-luxe-burgundy font-normal">{selectedColor || 'Please choose'}</span>
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        onClick={() => {
                          setSelectedColor(color.name);
                          setValidationError('');
                        }}
                        className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                          isSelected
                            ? 'border-luxe-burgundy bg-luxe-white shadow-sm ring-1 ring-luxe-burgundy'
                            : 'border-luxe-black/20 hover:border-luxe-black/50 bg-luxe-white/50'
                        }`}
                      >
                        <span 
                          className="w-3.5 h-3.5 rounded-full border border-black/20 flex-shrink-0" 
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="text-luxe-black font-medium">{color.name}</span>
                        {isSelected && <Check className="w-3 h-3 text-luxe-burgundy ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-5">
                <label className="block text-xs uppercase tracking-luxury font-semibold text-luxe-black mb-2">
                  Select Size: <span className="text-luxe-burgundy font-normal">{selectedSize || 'Please choose'}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        onClick={() => {
                          setSelectedSize(size);
                          setValidationError('');
                        }}
                        className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all border ${
                          isSelected
                            ? 'bg-luxe-burgundy text-luxe-ivory border-luxe-burgundy shadow-sm'
                            : 'bg-luxe-white text-luxe-black border-luxe-black/20 hover:border-luxe-burgundy'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-5 flex items-center space-x-4">
                <label className="text-xs uppercase tracking-luxury font-semibold text-luxe-black">
                  Quantity:
                </label>
                <div className="flex items-center border border-luxe-black/20 bg-luxe-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-luxe-black hover:bg-luxe-blush/20 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-1 text-sm font-medium text-luxe-black min-w-[2.5rem] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-luxe-black hover:bg-luxe-blush/20 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Validation Warning Alert */}
              {validationError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2 rounded">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}
            </div>

            {/* Action Buttons & Value Props */}
            <div className="pt-4 border-t border-luxe-black/10 space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full py-3.5 px-4 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-200 flex items-center justify-center space-x-2.5 shadow-md hover:shadow-lg"
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#B99462]" />
                    <span>Add to Cart • {product.priceFormatted}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full py-3 px-4 bg-[#171414] hover:bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-200 flex items-center justify-center space-x-2 shadow-sm"
              >
                <span>BUY NOW • IMMEDIATE CHECKOUT</span>
                <ArrowRight className="w-4 h-4 text-[#B99462]" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleOrderWhatsApp}
                  className="w-full py-2.5 px-3 border border-[#7B1528] text-[#7B1528] hover:bg-[#7B1528]/5 text-[11px] font-semibold tracking-luxury uppercase transition-all duration-200 flex items-center justify-center space-x-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
                  <span>WhatsApp Order</span>
                </button>

                <Link
                  to={`/products/${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')}`}
                  onClick={onClose}
                  className="w-full py-2.5 px-3 border border-[#B99462]/50 text-[#171414] hover:bg-[#F8EDE6] text-[11px] font-semibold tracking-luxury uppercase transition-all duration-200 flex items-center justify-center space-x-1"
                >
                  <span>Full Details</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#B99462]" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] text-luxe-black/70 pt-2">
                <div className="flex items-center space-x-1.5">
                  <Truck className="w-3.5 h-3.5 text-[#B99462] flex-shrink-0" />
                  <span>Nationwide Courier in Nigeria</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B99462] flex-shrink-0" />
                  <span>100% Authentic Luxury Guarantee</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
