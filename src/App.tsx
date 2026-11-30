import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CartDrawer } from './components/CartDrawer';
import { SearchModal } from './components/SearchModal';
import { WhatsAppFloatingBadge } from './components/WhatsAppFloatingBadge';
import { ScrollHoverCircle } from './components/ScrollHoverCircle';
import { LuxuryCursor } from './components/LuxuryCursor';
import { ScrollToTop } from './components/ScrollToTop';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';

// Public Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

// Commerce Pages
import { ProductDetail } from './pages/ProductDetail';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/checkout/Checkout';
import { OrderConfirmation } from './pages/checkout/OrderConfirmation';

// Auth & Dashboard Pages
import { Login } from './pages/auth/Login';
import { Register } from './pages/auth/Register';
import { CustomerDashboard } from './pages/account/Dashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

import { Product } from './types';

export const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isAdminRoute = location.pathname.startsWith('/admin');

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8EDE6] selection:bg-[#7B1528] selection:text-white">
      <ScrollToTop />
      
      {/* 1. Main Navigation Bar (Shown on non-home & non-admin pages; on home it is integrated inside the 100vh hero) */}
      {!isHome && !isAdminRoute && <Navbar onOpenSearch={() => setIsSearchOpen(true)} />}

      {/* 2. Main Route Views */}
      <main className="flex-1">
        <Routes>
          {/* Public Pages */}
          <Route 
            path="/" 
            element={
              <Home 
                onSelectProduct={handleSelectProduct} 
                onOpenSearch={() => setIsSearchOpen(true)} 
              />
            } 
          />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Services />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery onSelectProduct={handleSelectProduct} />} />
          <Route path="/contact" element={<Contact />} />

          {/* E-Commerce Shopping Routes */}
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<CustomerDashboard />} />
          <Route path="/payment/success" element={<OrderConfirmation />} />
          <Route path="/payment/callback" element={<OrderConfirmation />} />
          <Route path="/payment/failed" element={<Checkout />} />

          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<Login />} />
          <Route path="/reset-password" element={<Login />} />
          <Route path="/verify-email" element={<Login />} />

          {/* Customer Portal */}
          <Route path="/account" element={<CustomerDashboard />} />
          <Route path="/account/*" element={<CustomerDashboard />} />

          {/* Private Administrator Suite */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route 
            path="*" 
            element={
              <Home 
                onSelectProduct={handleSelectProduct} 
                onOpenSearch={() => setIsSearchOpen(true)} 
              />
            } 
          />
        </Routes>
      </main>

      {/* 3. Global Footer (Hidden on Admin) */}
      {!isAdminRoute && <Footer />}

      {/* 4. Interactive Modals & Drawers */}
      <ProductModal
        product={selectedProduct}
        onClose={handleCloseModal}
      />

      <WishlistDrawer
        onSelectProduct={handleSelectProduct}
      />

      <CartDrawer />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      {/* 5. Floating Concierge Badge & Scroll Hover Circle (Hidden on Admin) */}
      {!isAdminRoute && (
        <>
          <WhatsAppFloatingBadge />
          <ScrollHoverCircle />
          <PWAInstallPrompt />
        </>
      )}

      {/* 6. Interactive Luxury Hover Circle Cursor */}
      <LuxuryCursor />

      {/* 7. Install Mobile App (PWA) Prompt */}
      {!isAdminRoute && <PWAInstallPrompt />}
    </div>
  );
};

export default App;
