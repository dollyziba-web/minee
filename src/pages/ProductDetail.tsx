import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ShoppingBag, 
  Heart, 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Check, 
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { DBProduct } from '../types/database';
import { storeService } from '../services/storeService';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState<DBProduct | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<DBProduct[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      setIsLoading(true);
      if (!slug) return;
      const found = await storeService.getProductBySlug(slug);
      if (found) {
        setProduct(found);
        setSelectedImageIndex(0);
        setSelectedSize(found.sizes[0] || 'Standard');
        setSelectedColor(found.colors[0]?.name || 'Standard');
        setQuantity(1);

        // Fetch related products
        const all = await storeService.getProducts();
        const related = all
          .filter(p => p.id !== found.id && p.category_name === found.category_name)
          .slice(0, 3);
        setRelatedProducts(related.length > 0 ? related : all.filter(p => p.id !== found.id).slice(0, 3));
      }
      setIsLoading(false);
    };

    loadProduct();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F8EDE6] flex items-center justify-center py-20">
        <div className="w-8 h-8 rounded-full border-2 border-[#7B1528] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#F8EDE6] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <h2 className="font-serif text-3xl text-[#171414]">Piece Not Found</h2>
        <p className="text-sm text-[#171414]/70">The luxury fashion item you requested is currently unavailable.</p>
        <Link
          to="/gallery"
          className="px-6 py-3 bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity);
    setIsAddedFeedback(true);
    setTimeout(() => setIsAddedFeedback(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    if (product.sizes.length > 0 && !selectedSize) {
      alert('Please select an atelier size before proceeding to checkout.');
      return;
    }
    addItem(product, selectedSize || 'Standard', selectedColor || 'Standard', quantity);
    navigate('/checkout');
  };

  const images = product.images && product.images.length > 0 
    ? product.images 
    : [{ id: '1', product_id: product.id, image_url: '/images/products/home_edit_rose_gown.jpg', display_order: 1, is_primary: true }];

  return (
    <div className="min-h-screen bg-[#F8EDE6] pt-8 sm:pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6 flex items-center space-x-2 text-xs font-sans tracking-luxury uppercase text-[#B99462]">
          <Link to="/" className="hover:text-[#7B1528] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/gallery" className="hover:text-[#7B1528] transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-[#171414] truncate max-w-xs">{product.name}</span>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center space-x-1.5 text-xs font-sans text-[#171414]/70 hover:text-[#7B1528] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Main Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Left Column: Multi-Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Image */}
            <div className="relative bg-white border border-[#B99462]/30 overflow-hidden group shadow-xs">
              <img
                src={images[selectedImageIndex]?.image_url || images[0].image_url}
                alt={product.name}
                className="w-full h-[520px] sm:h-[640px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />

              {/* Wishlist Icon Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-[#7B1528] shadow-md hover:bg-white hover:scale-110 transition-all duration-300"
                aria-label="Save to Wishlist"
              >
                <Heart 
                  className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-[#7B1528] text-[#7B1528]' : 'stroke-[1.8]'}`} 
                />
              </button>

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col space-y-2 pointer-events-none">
                {product.is_new_arrival && (
                  <span className="bg-[#7B1528] text-white text-[9.5px] font-sans font-semibold tracking-luxury uppercase px-2.5 py-1 shadow-sm">
                    New Edit
                  </span>
                )}
                {product.is_bestseller && (
                  <span className="bg-[#B99462] text-white text-[9.5px] font-sans font-semibold tracking-luxury uppercase px-2.5 py-1 shadow-sm">
                    Signature
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-20 h-24 border-2 shrink-0 bg-white transition-all overflow-hidden ${
                      selectedImageIndex === idx 
                        ? 'border-[#7B1528] ring-1 ring-[#7B1528]' 
                        : 'border-[#B99462]/30 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.image_url}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information, Pricing, Variants & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Header info */}
            <div className="border-b border-[#7B1528]/15 pb-5 space-y-2">
              <span className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block">
                {product.category_name} • SKU: {product.sku}
              </span>
              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-[#171414] leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline space-x-3 pt-2">
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#7B1528]">
                  ₦{product.price_ngn.toLocaleString()}
                </span>
                {product.compare_at_price_ngn && (
                  <span className="font-serif text-lg text-[#171414]/40 line-through">
                    ₦{product.compare_at_price_ngn.toLocaleString()}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="space-y-3 text-xs sm:text-sm text-[#171414]/80 font-sans leading-relaxed">
              <p>{product.description}</p>
              {product.fabric_details && (
                <div className="bg-white p-3.5 border border-[#B99462]/30 rounded-xs">
                  <span className="font-semibold text-[#7B1528] block text-[11px] uppercase tracking-luxury mb-1">
                    Fabric & Material Details
                  </span>
                  <p className="text-xs text-[#171414]/80">{product.fabric_details}</p>
                </div>
              )}
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5 pt-2">
              <div className="flex justify-between items-center text-xs font-sans">
                <span className="font-semibold uppercase tracking-luxury text-[#171414]">
                  Select Size: <strong className="text-[#7B1528]">{selectedSize}</strong>
                </span>
                <a 
                  href="https://wa.me/2349129129572?text=Hello%20Zinat%20Luxe,%20I%20would%20like%20sizing%20guidance%20for%20the%20" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#B99462] hover:text-[#7B1528] underline inline-flex items-center space-x-1"
                >
                  <HelpCircle className="w-3 h-3" />
                  <span>Bespoke Sizing Assistance</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2.5 text-xs font-sans font-medium transition-all duration-200 border ${
                      selectedSize === size
                        ? 'bg-[#7B1528] text-white border-[#7B1528] shadow-sm'
                        : 'bg-white text-[#171414] border-[#B99462]/40 hover:border-[#7B1528]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Swatch Selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <span className="text-xs font-sans font-semibold uppercase tracking-luxury text-[#171414] block">
                  Select Palette Shade: <strong className="text-[#7B1528]">{selectedColor}</strong>
                </span>
                <div className="flex items-center space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`group relative flex items-center justify-center p-1 rounded-full border-2 transition-all ${
                        selectedColor === color.name 
                          ? 'border-[#7B1528] scale-110' 
                          : 'border-transparent hover:border-[#B99462]'
                      }`}
                      title={color.name}
                    >
                      <span 
                        className="w-6 h-6 rounded-full block border border-black/10 shadow-xs"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions: Add to Cart + Immediate Checkout + WhatsApp Consultation */}
            <div className="space-y-3 pt-4 border-t border-[#7B1528]/15">
              <button
                onClick={handleAddToCart}
                disabled={product.stock_quantity === 0}
                className="w-full py-4 bg-[#7B1528] hover:bg-[#671C27] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isAddedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFF8F3]" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart • ₦{product.price_ngn.toLocaleString()}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock_quantity === 0}
                className="w-full py-3.5 bg-[#171414] hover:bg-[#7B1528] text-white text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>BUY NOW • IMMEDIATE CHECKOUT</span>
                <ArrowRight className="w-4 h-4 text-[#B99462]" />
              </button>

              <a
                href={`https://wa.me/2349129129572?text=Hello%20Zinat%20Luxe,%20I%20am%20inquiring%20about%20the%20${encodeURIComponent(product.name)}%20(SKU:%20${product.sku})`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-transparent border border-[#7B1528] text-[#7B1528] hover:bg-[#7B1528]/5 text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700" />
                <span>Consult Concierge via WhatsApp</span>
              </a>
            </div>

            {/* Reassurance Badges */}
            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#7B1528]/10 text-[#171414]">
              <div className="flex items-center space-x-2.5 text-xs font-sans">
                <Truck className="w-4 h-4 text-[#7B1528] shrink-0" />
                <span>Express Nationwide Dispatch</span>
              </div>
              <div className="flex items-center space-x-2.5 text-xs font-sans">
                <ShieldCheck className="w-4 h-4 text-[#7B1528] shrink-0" />
                <span>100% Authentic Luxury Guarantee</span>
              </div>
            </div>

          </div>

        </div>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-[#7B1528]/15 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-[11px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold">
                Curated Recommendations
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#171414]">
                Complete Your Look
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedProducts.map((rel) => (
                <div key={rel.id} className="bg-white border border-[#B99462]/30 group overflow-hidden">
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={rel.images[0]?.image_url || '/images/products/home_edit_rose_gown.jpg'}
                      alt={rel.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 text-center space-y-2">
                    <span className="text-[10px] font-sans tracking-luxury uppercase text-[#B99462] font-semibold block">
                      {rel.category_name}
                    </span>
                    <h3 className="font-serif text-lg text-[#171414] font-medium group-hover:text-[#7B1528] transition-colors truncate">
                      {rel.name}
                    </h3>
                    <div className="font-serif text-base font-semibold text-[#7B1528]">
                      ₦{rel.price_ngn.toLocaleString()}
                    </div>
                    <Link
                      to={`/products/${rel.slug}`}
                      className="block w-full py-2.5 mt-2 border border-[#7B1528] text-[#7B1528] hover:bg-[#7B1528] hover:text-white text-xs font-semibold tracking-luxury uppercase transition-colors"
                    >
                      View Piece
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
