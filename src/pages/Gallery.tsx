import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, X, Heart, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { storeService } from '../services/storeService';
import { ProductCard } from '../components/ProductCard';
import { Product, CategoryType } from '../types';
import { useWishlist } from '../context/WishlistContext';

interface GalleryProps {
  onSelectProduct: (product: Product) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ onSelectProduct }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') as CategoryType | null;

  const [activeCategory, setActiveCategory] = useState<CategoryType>(categoryParam || 'ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');
  const [showOnlyWishlist, setShowOnlyWishlist] = useState<boolean>(false);
  const [allProducts, setAllProducts] = useState<Product[]>(PRODUCTS);

  const { wishlistIds } = useWishlist();

  // Load dynamically from store service
  useEffect(() => {
    const fetchProds = async () => {
      const dbProds = await storeService.getProducts();
      if (dbProds && dbProds.length > 0) {
        const mapped: Product[] = dbProds.map(p => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          category: (p.category_name?.toUpperCase() as CategoryType) || 'DRESSES',
          price: p.price_ngn,
          priceFormatted: `₦${p.price_ngn.toLocaleString()}`,
          image: p.images[0]?.image_url || '/images/products/home_edit_rose_gown.jpg',
          hoverImage: p.images[1]?.image_url,
          description: p.description,
          fabricDetails: p.fabric_details || '',
          stylingNotes: p.styling_notes || '',
          sizes: p.sizes,
          colors: p.colors,
          isNewArrival: p.is_new_arrival,
          isBestseller: p.is_bestseller,
          inStock: p.stock_quantity > 0
        }));
        setAllProducts(mapped);
      }
    };
    fetchProds();
  }, []);

  // Sync category param if URL changes
  useEffect(() => {
    if (categoryParam) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const categories: CategoryType[] = [
    'ALL',
    'CLOTHING',
    'DRESSES',
    'TOPS',
    'TWO-PIECE SETS',
    'CORPORATE WEAR',
    'HANDBAGS',
    'SHOES',
    'ACCESSORIES'
  ];

  const handleCategoryChange = (cat: CategoryType) => {
    setActiveCategory(cat);
    if (cat === 'ALL') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      // Category filter
      if (activeCategory !== 'ALL') {
        const matchesCat = product.category === activeCategory || product.subCategory === activeCategory;
        if (!matchesCat) return false;
      }

      // Wishlist only filter
      if (showOnlyWishlist) {
        if (!wishlistIds.includes(product.id)) return false;
      }

      // Search Query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesSearch = 
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.fabricDetails.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      // 'featured' defaults: new arrivals and bestsellers first
      if (a.isNewArrival && !b.isNewArrival) return -1;
      if (!a.isNewArrival && b.isNewArrival) return 1;
      return 0;
    });
  }, [activeCategory, searchQuery, sortBy, showOnlyWishlist, wishlistIds]);

  return (
    <div className="bg-luxe-ivory min-h-screen pb-24">
      
      {/* Editorial Page Header */}
      <section className="py-16 sm:py-20 bg-luxe-ivory border-b border-luxe-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-luxury text-luxe-burgundy font-semibold block">
            THE CATALOGUE & ATELIER
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-luxe-black font-normal">
            THE ZINAT LUXE COLLECTION
          </h1>
          <div className="w-14 h-[1.5px] bg-luxe-gold mx-auto my-3" />
          <p className="text-sm sm:text-base text-luxe-black/70 font-light max-w-xl mx-auto leading-relaxed">
            Explore beautifully curated fashion pieces selected to complement your style. Order effortlessly via WhatsApp with custom sizing and bespoke presentation.
          </p>
        </div>
      </section>

      {/* Main Filter & Gallery Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Category Pills Bar */}
        <div className="flex items-center overflow-x-auto no-scrollbar pb-4 space-x-2 border-b border-luxe-black/10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs font-semibold tracking-luxury uppercase whitespace-nowrap transition-all duration-200 border ${
                  isActive
                    ? 'bg-luxe-burgundy text-luxe-ivory border-luxe-burgundy shadow-sm'
                    : 'bg-luxe-white text-luxe-black/80 border-luxe-black/15 hover:border-luxe-gold hover:text-luxe-burgundy'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Controls Bar: Search, Wishlist Toggle, Sort */}
        <div className="py-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-luxe-black/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, fabric, style..."
              className="w-full pl-10 pr-9 py-2.5 bg-luxe-white border border-luxe-black/15 text-xs text-luxe-black placeholder:text-luxe-black/40 focus:outline-none focus:border-luxe-burgundy"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-luxe-black/40 hover:text-luxe-black"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right Tools: Wishlist Toggle & Sort */}
          <div className="flex items-center space-x-3 self-end md:self-auto">
            {/* Show only wishlist button */}
            <button
              onClick={() => setShowOnlyWishlist(!showOnlyWishlist)}
              className={`flex items-center space-x-1.5 px-3.5 py-2.5 text-xs font-medium border transition-colors ${
                showOnlyWishlist
                  ? 'bg-luxe-burgundy text-luxe-ivory border-luxe-burgundy'
                  : 'bg-luxe-white text-luxe-black border-luxe-black/15 hover:border-luxe-burgundy'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${showOnlyWishlist ? 'fill-current' : ''}`} />
              <span className="hidden sm:inline">Wishlist ({wishlistIds.length})</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2 bg-luxe-white border border-luxe-black/15 px-3 py-2 text-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-luxe-gold" />
              <span className="text-luxe-black/60 hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-luxe-black font-medium focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Edit</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetical (A - Z)</option>
              </select>
            </div>
          </div>

        </div>

        {/* Results Count & Active Filters Indicator */}
        <div className="pb-6 flex items-center justify-between text-xs text-luxe-black/60">
          <div>
            Showing <span className="font-semibold text-luxe-black">{filteredProducts.length}</span> luxury pieces
            {activeCategory !== 'ALL' && <span> in <strong className="text-luxe-burgundy">{activeCategory}</strong></span>}
            {searchQuery && <span> matching "<strong>{searchQuery}</strong>"</span>}
          </div>

          {(activeCategory !== 'ALL' || searchQuery || showOnlyWishlist) && (
            <button
              onClick={() => {
                handleCategoryChange('ALL');
                setSearchQuery('');
                setShowOnlyWishlist(false);
              }}
              className="text-luxe-burgundy hover:underline font-medium text-[11px] uppercase tracking-wider"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center bg-luxe-white border border-luxe-black/10 p-8 space-y-4">
            <Sparkles className="w-8 h-8 text-luxe-gold mx-auto stroke-[1.5]" />
            <h3 className="font-serif text-2xl text-luxe-black font-normal">
              No Pieces Match Your Current Selection
            </h3>
            <p className="text-xs text-luxe-black/60 max-w-md mx-auto">
              Please adjust your category filter or search keywords. You can also chat directly with our WhatsApp concierge for custom sourcing.
            </p>
            <button
              onClick={() => {
                handleCategoryChange('ALL');
                setSearchQuery('');
                setShowOnlyWishlist(false);
              }}
              className="px-6 py-2.5 bg-luxe-burgundy text-luxe-ivory text-xs font-semibold tracking-luxury uppercase hover:bg-luxe-burgundyLight"
            >
              View Full Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={onSelectProduct}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
