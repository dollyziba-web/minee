import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu, X, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { wishlistIds, setIsWishlistOpen } = useWishlist();
  const { itemCount, setIsCartOpen } = useCart();
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Service', path: '/service' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <>
      {/* 8.1 Slim Announcement Bar */}
      <div className="bg-[#7B1528] text-[#F8EDE6] text-[10px] sm:text-[11px] font-sans tracking-[0.2em] uppercase py-2 px-4 text-center border-b border-[#B99462]/30 flex items-center justify-center space-x-2">
        <span>THE ART OF FEMININE ELEGANCE — DISCOVER ZINAT LUXE</span>
      </div>

      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-[#F8EDE6]/95 backdrop-blur-md shadow-sm border-b border-[#B99462]/20 py-3 sm:py-3.5' 
            : 'bg-[#F8EDE6]/90 backdrop-blur-sm border-b border-[#7B1528]/10 py-4 sm:py-4.5'
        }`}
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[#171414] hover:text-[#7B1528] transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Left: Luxury Brand Wordmark Logo */}
          <div className="flex items-center space-x-3 shrink-0">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <img 
                src="/images/hero/logo_monogram.png" 
                alt="ZL Monogram" 
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
              />
              <span className="font-serif text-xl sm:text-2xl tracking-[0.2em] font-medium text-[#7B1528] group-hover:text-[#671C27] transition-colors whitespace-nowrap">
                ZINAT LUXE
              </span>
            </Link>
          </div>

          {/* Centre: Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-[13px] font-sans tracking-luxury uppercase font-medium transition-colors relative py-1 ${
                    isActive 
                      ? 'text-[#7B1528] font-semibold' 
                      : 'text-[#171414]/85 hover:text-[#7B1528]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#B99462] mx-auto w-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions (Search, Account, Wishlist, Shopping Bag) */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 text-[#171414]">
            
            {/* 1. Search */}
            <button
              onClick={onOpenSearch}
              className="p-2 text-[#171414] hover:text-[#7B1528] hover:bg-[#7B1528]/5 rounded-full transition-colors"
              aria-label="Search Collection"
              title="Search Collection"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
            </button>

            {/* 2. Account */}
            <Link
              to={user ? (isAdmin ? '/admin' : '/account') : '/login'}
              className="p-2 text-[#171414] hover:text-[#7B1528] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
              aria-label="Client Account"
              title={user ? `Signed in as ${user.full_name}` : 'Sign In to Account'}
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8]" />
              {user && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </Link>

            {/* 3. Wishlist */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-[#171414] hover:text-[#7B1528] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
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

            <span className="h-4 w-[1px] bg-[#171414]/20 hidden sm:inline-block mx-0.5" />

            {/* 4. Shopping Bag with Count */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-[#7B1528] hover:text-[#671C27] hover:bg-[#7B1528]/5 rounded-full transition-colors relative"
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
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[64px] bg-[#171414]/60 backdrop-blur-sm z-50">
          <div className="bg-[#F8EDE6] w-4/5 max-w-sm h-full p-6 shadow-2xl flex flex-col justify-between border-r border-[#B99462]/30 animate-fade-in">
            <div className="space-y-6">
              <div className="border-b border-[#7B1528]/15 pb-4">
                <span className="font-serif text-xl tracking-[0.2em] font-medium text-[#7B1528] block">
                  ZINAT LUXE
                </span>
                <span className="text-[10px] tracking-luxury text-[#B99462] uppercase font-semibold">
                  Nigeria • Contemporary Luxury
                </span>
              </div>

              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                      `flex items-center justify-between text-sm tracking-luxury uppercase py-2 font-medium transition-colors ${
                        isActive 
                          ? 'text-[#7B1528] font-bold border-l-2 border-[#7B1528] pl-3' 
                          : 'text-[#171414]/80 hover:text-[#7B1528] pl-1'
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <ArrowRight className="w-4 h-4 text-[#7B1528]/60" />
                  </NavLink>
                ))}

                <Link
                  to={user ? '/account' : '/login'}
                  className="flex items-center justify-between text-sm tracking-luxury uppercase py-2 font-medium text-[#7B1528] border-t border-[#7B1528]/15 pt-4"
                >
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{user ? `Account (${user.full_name})` : 'Client Sign In'}</span>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center justify-between text-xs tracking-luxury uppercase py-2 font-bold text-[#7B1528] bg-[#7B1528]/10 px-3"
                  >
                    <span>Admin Suite</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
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
              <p className="text-[11px] text-center text-[#171414]/60 pt-1">
                dollyziba@gmail.com
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
    </>
  );
};
