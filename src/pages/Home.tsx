import React, { useState } from 'react';
import { Link, useNavigate, NavLink } from 'react-router-dom';
import { 
  ArrowRight, 
  Search, 
  ShoppingBag, 
  Heart,
  User,
  Menu, 
  X, 
  Diamond, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { HOME_LATEST_EDIT, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Product } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface HomeProps {
  onSelectProduct: (product: Product) => void;
  onOpenSearch?: () => void;
}

export const Home: React.FC<HomeProps> = ({ onSelectProduct, onOpenSearch }) => {
  const navigate = useNavigate();
  const { wishlistIds, setIsWishlistOpen } = useWishlist();
  const { itemCount, setIsCartOpen, addItem } = useCart();
  const { user, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [addedCategory, setAddedCategory] = useState<string | null>(null);

  const handleCategoryAddToCart = (e: React.MouseEvent, categoryQuery: string, catTitle: string) => {
    e.stopPropagation();
    let rawProd = PRODUCTS.find(p => p.subCategory === categoryQuery || p.category === categoryQuery);
    if (!rawProd) {
      if (categoryQuery === 'CLOTHING') rawProd = PRODUCTS[0];
      else if (categoryQuery === 'HANDBAGS') rawProd = PRODUCTS[1];
      else if (categoryQuery === 'SHOES') rawProd = PRODUCTS[17];
      else rawProd = PRODUCTS[20];
    }
    
    const dbProduct = {
      id: rawProd.id,
      name: rawProd.name,
      slug: rawProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
      sku: rawProd.sku,
      category_id: 'cat_' + categoryQuery.toLowerCase(),
      description: rawProd.description,
      composition: 'Haute couture luxury fabric',
      care_instructions: 'Specialist dry clean only',
      price_ngn: rawProd.price,
      stock_quantity: 15,
      is_new_arrival: !!rawProd.isNewArrival,
      is_bestseller: !!rawProd.isBestseller,
      is_featured: false,
      is_published: true,
      category_name: rawProd.category,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      images: [
        { id: '1', product_id: rawProd.id, image_url: rawProd.image, alt_text: rawProd.name, display_order: 1, is_primary: true }
      ],
      variants: [],
      colors: rawProd.colors,
      sizes: rawProd.sizes
    };

    addItem(dbProduct, rawProd.sizes[0] || 'Standard', rawProd.colors[0]?.name || 'Standard', 1);
    setAddedCategory(catTitle);
    setIsCartOpen(true);
    setTimeout(() => setAddedCategory(null), 2500);
  };

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !/^\S+@\S+\.\S+$/.test(newsletterEmail)) {
      setNewsletterStatus('error');
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }

    setNewsletterStatus('loading');
    setTimeout(() => {
      setNewsletterStatus('success');
      setNewsletterMsg('Thank you for subscribing to Zinat Luxe. An exclusive invitation to our private salon preview has been sent.');
      setNewsletterEmail('');
    }, 800);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Service', path: '/service' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const categories = [
    {
      title: 'Haute Clothing',
      categoryQuery: 'CLOTHING',
      subtitle: 'Couture Gowns & Tailored Sets',
      image: '/images/categories/cat_clothing.jpg',
    },
    {
      title: 'Designer Handbags',
      categoryQuery: 'HANDBAGS',
      subtitle: 'Quilted Lambskin & Top Handles',
      image: '/images/categories/cat_handbags.jpg',
    },
    {
      title: 'Luxury Footwear',
      categoryQuery: 'SHOES',
      subtitle: 'Stilettos, Pumps & Mules',
      image: '/images/categories/cat_shoes.jpg',
    },
    {
      title: 'Fashion Accessories',
      categoryQuery: 'ACCESSORIES',
      subtitle: 'Silk Scarves, Gold & Pearls',
      image: '/images/categories/cat_accessories.jpg',
    },
  ];

  return (
    <div className="bg-[#F8EDE6]">
      
      {/* ======================================================== */}
      {/* 1. SEAMLESS LUXURY HERO SECTION                          */}
      {/* 100vh / 100svh Full-Screen Composition                   */}
      {/* Transparent Model Cutout perfectly grounded in boutique  */}
      {/* Zero duplicate text, 100% crisp typography               */}
      {/* ======================================================== */}
      <section className="relative w-full min-h-[100svh] lg:h-[100svh] lg:overflow-hidden flex flex-col justify-between bg-[#F8ECE6] border-b border-[#7B1528]/15">
        
        {/* Soft Luxury Boutique Background with Subtle Architectural Paneling */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 95% 85% at 75% 35%, #FFF8F3 0%, #F8ECE6 45%, #F4E2D8 100%)'
          }}
        />

        {/* ====================================================== */}
        {/* 8.1 SLIM ANNOUNCEMENT BAR                               */}
        {/* ====================================================== */}
        <div className="relative z-30 w-full bg-[#7B1528] text-[#F8EDE6] text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase py-2 px-4 text-center border-b border-[#B99462]/30 flex items-center justify-center space-x-2">
          <span>THE ART OF FEMININE ELEGANCE — DISCOVER ZINAT LUXE</span>
        </div>

        {/* ====================================================== */}
        {/* TOP: Integrated Navigation Bar                          */}
        {/* ====================================================== */}
        <header className="relative z-30 w-full pt-3 sm:pt-4 pb-1 sm:pb-2 px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            
            {/* Mobile menu trigger */}
            <div className="flex items-center lg:hidden shrink-0">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 text-[#7B1528] hover:text-[#671C27] transition-colors focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* LEFT: Gold ZL Monogram Logo + ZINAT LUXE Brand Name */}
            <div className="flex items-center space-x-2.5 sm:space-x-3 shrink-0">
              <Link to="/" className="flex items-center space-x-2 sm:space-x-2.5 group">
                <img 
                  src="/images/hero/logo_monogram.png" 
                  alt="ZL Monogram" 
                  className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
                />
                <span className="font-serif text-lg sm:text-2xl tracking-[0.18em] sm:tracking-[0.2em] font-medium text-[#7B1528] group-hover:text-[#671C27] transition-colors whitespace-nowrap">
                  ZINAT LUXE
                </span>
              </Link>
            </div>

            {/* CENTRE: Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[13px] font-sans tracking-luxury font-medium transition-colors relative py-1 ${
                      isActive 
                        ? 'text-[#7B1528] font-semibold' 
                        : 'text-[#7B1528]/85 hover:text-[#7B1528]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C58D50] mx-auto w-full" />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* RIGHT: Search, Account, Wishlist, Shopping Bag */}
            <div className="flex items-center space-x-1.5 sm:space-x-2.5 text-[#7B1528] shrink-0 pr-0.5 sm:pr-1">
              <button
                onClick={onOpenSearch}
                className="p-1.5 sm:p-2 hover:text-[#671C27] hover:bg-[#7B1528]/5 rounded-full transition-colors"
                aria-label="Search Collection"
                title="Search Collection"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
              </button>

              <Link
                to={user ? (isAdmin ? '/admin' : '/account') : '/login'}
                className="p-1.5 sm:p-2 hover:text-[#671C27] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
                aria-label="Client Account"
                title={user ? `Signed in as ${user.full_name}` : 'Sign In to Account'}
              >
                <User className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
                {user && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
                )}
              </Link>

              <button
                onClick={() => setIsWishlistOpen(true)}
                className="p-1.5 sm:p-2 hover:text-[#671C27] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
                aria-label="Saved Wishlist"
                title="Saved Wishlist"
              >
                <Heart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
                {wishlistIds.length > 0 && (
                  <span className="absolute top-1 right-1 bg-[#B99462] text-white text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                    {wishlistIds.length}
                  </span>
                )}
              </button>

              <span className="h-4 w-[1px] bg-[#7B1528]/30 hidden sm:inline-block mx-0.5" />

              <button
                onClick={() => setIsCartOpen(true)}
                className="p-1.5 sm:p-2 hover:text-[#671C27] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
                aria-label="Shopping Bag"
                title="View Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-1 bg-[#7B1528] text-white text-[9px] font-sans font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>

          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden fixed inset-0 top-[62px] sm:top-[68px] bg-[#292525]/60 backdrop-blur-sm z-50">
              <div className="bg-[#F8ECE6] w-4/5 max-w-sm h-full p-6 shadow-2xl flex flex-col justify-between border-r border-[#7B1528]/20 animate-fade-in">
                <div className="space-y-6">
                  <div className="border-b border-[#7B1528]/15 pb-4">
                    <span className="font-serif text-xl tracking-[0.2em] font-medium text-[#7B1528] block">
                      ZINAT LUXE
                    </span>
                    <span className="text-[10px] tracking-luxury text-[#C58D50] uppercase font-semibold">
                      Nigeria • Contemporary Luxury
                    </span>
                  </div>

                  <div className="flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <NavLink
                        key={link.name}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between text-sm tracking-luxury uppercase py-2 font-medium transition-colors ${
                            isActive 
                              ? 'text-[#7B1528] font-bold border-l-2 border-[#7B1528] pl-3' 
                              : 'text-[#292525]/80 hover:text-[#7B1528] pl-1'
                          }`
                        }
                      >
                        <span>{link.name}</span>
                        <ArrowRight className="w-4 h-4 text-[#7B1528]/60" />
                      </NavLink>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#7B1528]/15 pt-5 space-y-2">
                  <a 
                    href="https://wa.me/2349129129572" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-center bg-[#7B1528] text-white py-2.5 px-4 text-xs font-semibold tracking-luxury uppercase hover:bg-[#671C27] transition-colors"
                  >
                    WhatsApp (09129129572)
                  </a>
                  <p className="text-[11px] text-center text-[#292525]/60 pt-1">
                    dollyziba@gmail.com
                  </p>
                </div>
              </div>
            </div>
          )}
        </header>

        {/* ====================================================== */}
        {/* MIDDLE: Seamless, Cohesive Split-Layout                */}
        {/* ====================================================== */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 w-full flex-1 flex items-center py-2 sm:py-3 lg:py-1">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 lg:gap-4 xl:gap-8 items-center w-full">
            
            {/* LEFT COLUMN: Clean, Crisp Typography Hierarchy */}
            <div className="md:col-span-7 xl:col-span-6 space-y-3.5 sm:space-y-4 lg:space-y-5 md:pr-2 text-left z-20 pt-2 md:pt-0">
              
              {/* Outlined Capsule Label */}
              <div className="inline-flex items-center space-x-2 border border-[#7B1528]/45 bg-[#F8ECE6] px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full shadow-xs">
                <span className="text-[#7B1528] text-xs font-bold leading-none">❋</span>
                <span className="text-[9.5px] sm:text-[11px] font-sans font-semibold tracking-luxury uppercase text-[#7B1528]">
                  THE ART OF FEMININE ELEGANCE
                </span>
              </div>

              {/* Main Headline */}
              <div className="space-y-0.5">
                <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] lg:text-[56px] xl:text-[64px] font-normal leading-[1.08] sm:leading-[1.06] tracking-tight text-[#292525]">
                  DRESS BEAUTIFULLY.
                </h1>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-[42px] lg:text-[56px] xl:text-[64px] font-normal italic leading-[1.08] sm:leading-[1.06] tracking-tight text-[#7B1528]">
                  LIVE CONFIDENTLY.
                </h2>
              </div>

              {/* Supporting Paragraph */}
              <p className="text-xs sm:text-sm md:text-[14px] lg:text-[16px] text-[#292525]/85 font-sans font-light leading-relaxed max-w-md sm:max-w-lg lg:max-w-xl">
                Discover an exquisite collection of shoes, bags and accessories, curated for women who make every moment their own.
              </p>

              {/* Dual CTA Buttons */}
              <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4">
                <Link
                  to="/gallery"
                  className="px-6 sm:px-8 py-3 sm:py-3.5 bg-[#7B1528] hover:bg-[#171414] text-white text-[11px] sm:text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 text-center shadow-md hover:shadow-lg border border-[#7B1528] hover:border-[#171414] inline-flex items-center justify-center space-x-2"
                >
                  <span>SHOP THE COLLECTION</span>
                  <span className="text-sm">→</span>
                </Link>

                <Link
                  to="/about"
                  className="px-6 sm:px-8 py-3 sm:py-3.5 bg-transparent hover:bg-[#7B1528] text-[#7B1528] hover:text-white text-[11px] sm:text-xs font-sans font-semibold tracking-luxury uppercase transition-all duration-300 text-center border border-[#7B1528] inline-flex items-center justify-center space-x-2"
                >
                  <span>EXPLORE OUR WORLD</span>
                  <span className="text-sm">→</span>
                </Link>
              </div>

              {/* Three Luxury Benefits Row Beneath Buttons */}
              <div className="pt-2 sm:pt-3 lg:pt-4 flex items-center space-x-2.5 sm:space-x-5 lg:space-x-4 xl:space-x-6 text-[#292525]">
                {/* 1. Luxury Quality */}
                <div className="flex items-center space-x-1.5 sm:space-x-2.5">
                  <Diamond className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#7B1528] flex-shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs leading-tight font-sans">
                    <span className="block font-medium text-[#292525]">Luxury</span>
                    <span className="block font-medium text-[#292525]/80">Quality</span>
                  </div>
                </div>

                <div className="w-[1px] h-5 sm:h-7 bg-[#292525]/20" />

                {/* 2. Secure Shopping */}
                <div className="flex items-center space-x-1.5 sm:space-x-2.5">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#7B1528] flex-shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs leading-tight font-sans">
                    <span className="block font-medium text-[#292525]">Secure</span>
                    <span className="block font-medium text-[#292525]/80">Shopping</span>
                  </div>
                </div>

                <div className="w-[1px] h-5 sm:h-7 bg-[#292525]/20" />

                {/* 3. Worldwide Shipping */}
                <div className="flex items-center space-x-1.5 sm:space-x-2.5">
                  <Truck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#7B1528] flex-shrink-0 stroke-[1.8]" />
                  <div className="text-[10px] sm:text-xs leading-tight font-sans">
                    <span className="block font-medium text-[#292525]">Worldwide</span>
                    <span className="block font-medium text-[#292525]/80">Shipping</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Elevated, Commanding Couture Model */}
            <div className="relative flex-1 md:col-span-5 xl:col-span-6 h-[48vh] sm:h-[54vh] md:h-[72vh] lg:h-[88vh] xl:h-[92vh] max-h-[920px] flex items-end justify-center md:justify-center lg:justify-center xl:justify-center md:-ml-2 lg:-ml-6 xl:-ml-10 z-10 pt-2 md:pt-0">
              
              {/* Subtle radial ambient spotlight behind model */}
              <div 
                className="absolute inset-0 pointer-events-none rounded-full filter blur-3xl opacity-70"
                style={{
                  background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(197, 141, 80, 0.25) 0%, rgba(248, 236, 230, 0) 70%)'
                }}
              />

              {/* The User-Supplied Haute Couture Model in Burgundy Gown */}
              <img
                src="/images/hero/hero_model_transparent.png"
                alt="ZINAT LUXE Haute Couture One-Shoulder Burgundy Gown with Ruffles and Handbag"
                className="relative z-10 max-h-[48vh] sm:max-h-[54vh] md:max-h-[72vh] lg:max-h-[88vh] xl:max-h-[92vh] h-full w-auto object-contain object-bottom drop-shadow-[0_22px_45px_rgba(41,37,37,0.25)] transform hover:scale-[1.015] transition-transform duration-700 ease-out"
              />

            </div>

          </div>
        </div>

        {/* Bottom subtle breathing space */}
        <div className="relative z-20 pb-0" />
      </section>

      {/* ======================================================== */}
      {/* 2. THE LATEST EDIT — 2 Curated Pictures (Exclusive)      */}
      {/* ======================================================== */}
      <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-luxury text-[#7B1528] font-semibold block mb-2">
            AUTUMN / WINTER COUTURE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#292525] font-normal">
            THE LATEST EDIT
          </h2>
          <div className="w-12 h-[1.5px] bg-[#C58D50] mx-auto my-3" />
          <p className="text-sm sm:text-base text-[#292525]/70 font-light">
            Fresh arrivals. Beautiful silhouettes. Effortless sophistication.
          </p>
        </div>

        {/* 2-Item Curated Showcase (No Repeated Gallery Images) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
          {HOME_LATEST_EDIT.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={onSelectProduct}
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/gallery"
            className="inline-flex items-center space-x-2 px-8 py-3 bg-[#292525] hover:bg-[#7B1528] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-300"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#C58D50]" />
          </Link>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. SHOP BY CATEGORY                                      */}
      {/* Clothing, Handbags, Shoes, Accessories                   */}
      {/* ======================================================== */}
      <section className="py-20 bg-[#F5E4DC]/50 border-y border-[#7B1528]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase tracking-luxury text-[#C58D50] font-semibold block mb-2">
              CURATED BOUTIQUE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#292525] font-normal">
              SHOP BY CATEGORY
            </h2>
            <div className="w-12 h-[1.5px] bg-[#C58D50] mx-auto my-3" />
            <p className="text-sm text-[#292525]/70 font-light">
              Explore our distinctive pillars of feminine elegance and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.title}
                onClick={() => navigate(`/gallery?category=${cat.categoryQuery}`)}
                className="group relative aspect-[3/4] overflow-hidden bg-[#292525] cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#292525]/85 via-[#292525]/30 to-transparent transition-opacity group-hover:opacity-90" />

                {/* Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 text-white flex flex-col justify-end space-y-1">
                  <span className="text-[10px] tracking-luxury uppercase text-[#C58D50] font-medium">
                    {cat.subtitle}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-normal group-hover:text-[#C58D50] transition-colors">
                    {cat.title}
                  </h3>
                  <button
                    onClick={(e) => handleCategoryAddToCart(e, cat.categoryQuery, cat.title)}
                    className="mt-3 w-full py-2.5 px-3 bg-[#7B1528] hover:bg-[#171414] text-white text-[11px] font-semibold tracking-luxury uppercase transition-all duration-300 flex items-center justify-center space-x-1.5 shadow-md"
                  >
                    <ShoppingBag className="w-3.5 h-3.5 text-[#B99462]" />
                    <span>{addedCategory === cat.title ? 'Added to Cart' : 'Add to Cart'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Single Explore Collection Button Underneath the Images */}
          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center space-x-2.5 px-9 py-3.5 bg-[#7B1528] hover:bg-[#171414] text-white text-xs font-semibold tracking-luxury uppercase transition-all duration-300 shadow-md hover:shadow-lg border border-[#7B1528] hover:border-[#171414]"
            >
              <span>EXPLORE COLLECTION</span>
              <ArrowRight className="w-4 h-4 text-[#B99462]" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. BRAND STATEMENT                                       */}
      {/* Editorial layout with whitespace & 1 relevant photograph  */}
      {/* ======================================================== */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden shadow-xl border border-[#C58D50]/30">
              <img
                src="/images/editorial/brand_statement.jpg"
                alt="Zinat Luxe Editorial Campaign"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-[#7B1528]/10 -z-10 border border-[#C58D50]/30" />
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-10 space-y-6">
            <span className="text-xs uppercase tracking-luxury text-[#7B1528] font-semibold block">
              OUR PHILOSOPHY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#292525] font-normal leading-tight">
              MORE THAN FASHION.<br />
              <span className="italic text-[#7B1528]">A STATEMENT OF YOU.</span>
            </h2>
            <div className="w-16 h-[1.5px] bg-[#C58D50]" />
            <p className="text-base sm:text-lg text-[#292525]/80 font-light leading-relaxed">
              At Zinat Luxe, we believe personal style is an expression of confidence, individuality and timeless beauty. Discover pieces that make every appearance unforgettable.
            </p>
            <p className="text-sm text-[#292525]/70 font-light leading-relaxed">
              Every dress, tailored suit, and handcrafted handbag in our boutique has been selected with uncompromising attention to fabric drape, silhouette perfection, and lasting elegance.
            </p>
            
            <div className="pt-3">
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 text-xs font-semibold tracking-luxury uppercase text-[#7B1528] hover:text-[#671C27] border-b border-[#7B1528] pb-1"
              >
                <span>Read The Story of Zinat Luxe</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. NEWSLETTER SECTION                                    */}
      {/* "BE THE FIRST TO KNOW"                                   */}
      {/* ======================================================== */}
      <section className="py-20 bg-[#7B1528] text-white border-t border-[#C58D50]/30 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <span className="text-xs uppercase tracking-luxury text-[#C58D50] font-semibold block">
            EXCLUSIVE PRIVATE CIRCLE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-wide">
            BE THE FIRST TO KNOW
          </h2>
          <div className="w-12 h-[1px] bg-[#C58D50] mx-auto" />
          <p className="text-sm sm:text-base text-white/80 font-light max-w-xl mx-auto leading-relaxed">
            Discover new arrivals, exclusive private salon updates and the latest bespoke collections from Zinat Luxe.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto pt-4 space-y-3">
            <div className="flex flex-col sm:flex-row shadow-lg">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus === 'error') setNewsletterStatus('idle');
                }}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 bg-[#F8EDE6] text-[#292525] placeholder:text-[#292525]/50 text-xs sm:text-sm font-sans focus:outline-none"
                disabled={newsletterStatus === 'loading'}
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'loading'}
                className="px-6 py-3 bg-[#C58D50] hover:bg-[#b07b42] text-white font-semibold text-xs tracking-luxury uppercase transition-colors whitespace-nowrap mt-2 sm:mt-0 flex items-center justify-center space-x-2"
              >
                {newsletterStatus === 'loading' ? (
                  <span>Joining...</span>
                ) : (
                  <span>SUBSCRIBE</span>
                )}
              </button>
            </div>

            {/* Validation & Feedback messages */}
            {newsletterStatus === 'error' && (
              <div className="flex items-center justify-center space-x-1.5 text-xs text-red-200 bg-red-950/60 p-2 rounded border border-red-400/40">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{newsletterMsg}</span>
              </div>
            )}

            {newsletterStatus === 'success' && (
              <div className="flex items-center justify-center space-x-2 text-xs text-emerald-200 bg-emerald-950/60 p-3 rounded border border-emerald-400/40 animate-fade-in">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-300" />
                <span>{newsletterMsg}</span>
              </div>
            )}

            <p className="text-[10px] text-white/60 pt-1">
              By subscribing, you agree to receive editorial newsletters from Zinat Luxe Nigeria. You may unsubscribe at any time.
            </p>
          </form>
        </div>
      </section>

    </div>
  );
};
