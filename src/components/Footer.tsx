import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Music2, Share2, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-luxe-black text-luxe-ivory border-t border-luxe-gold/30 pt-16 pb-12 selection:bg-luxe-gold selection:text-luxe-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-14 border-b border-luxe-ivory/10">
          
          {/* Brand Col */}
          <div className="space-y-5">
            <div>
              <span className="font-serif text-2xl sm:text-3xl tracking-[0.24em] font-medium text-luxe-ivory block">
                ZINAT LUXE
              </span>
              <span className="text-[9px] uppercase tracking-[0.38em] text-luxe-gold font-sans font-semibold mt-1 block">
                NIGERIA • CONTEMPORARY LUXURY
              </span>
            </div>
            <p className="text-sm text-luxe-ivory/70 leading-relaxed font-light pr-4">
              A high-end women's fashion boutique offering carefully selected luxury clothing, couture gowns, tailored two-piece outfits, handbags, heels and statement accessories.
            </p>
            <div className="pt-2">
              <a 
                href="https://wa.me/2349129129572" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs tracking-luxury uppercase text-luxe-gold hover:text-luxe-goldLight font-medium transition-colors group"
              >
                <span>Direct WhatsApp Concierge</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-luxury font-semibold text-luxe-gold mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-luxe-ivory/80 font-light">
              <li>
                <Link to="/" className="hover:text-luxe-gold transition-colors inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-luxe-gold transition-colors inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/service" className="hover:text-luxe-gold transition-colors inline-block">
                  Our Service
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-luxe-gold transition-colors inline-block">
                  Gallery & Boutique
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-luxe-gold transition-colors inline-block">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Shopping Categories */}
          <div>
            <h4 className="text-xs uppercase tracking-luxury font-semibold text-luxe-gold mb-5">
              Curated Collections
            </h4>
            <ul className="space-y-3 text-sm text-luxe-ivory/80 font-light">
              <li>
                <Link to="/gallery?category=CLOTHING" className="hover:text-luxe-gold transition-colors inline-block">
                  Haute Clothing & Dresses
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=TWO-PIECE SETS" className="hover:text-luxe-gold transition-colors inline-block">
                  Two-Piece Sets & Tailoring
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=CORPORATE WEAR" className="hover:text-luxe-gold transition-colors inline-block">
                  Executive Corporate Wear
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=HANDBAGS" className="hover:text-luxe-gold transition-colors inline-block">
                  Luxury Handbags & Purses
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=SHOES" className="hover:text-luxe-gold transition-colors inline-block">
                  Designer Heels & Footwear
                </Link>
              </li>
              <li>
                <Link to="/gallery?category=ACCESSORIES" className="hover:text-luxe-gold transition-colors inline-block">
                  Statement Fashion Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details & Social Links */}
          <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-luxury font-semibold text-luxe-gold mb-5">
              Client Concierge
            </h4>
            <div className="space-y-3 text-sm text-luxe-ivory/80 font-light">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-luxe-gold mt-1 flex-shrink-0" />
                <span>Nigeria (Nationwide & Worldwide Shipping)</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-luxe-gold flex-shrink-0" />
                <a href="tel:09129129572" className="hover:text-luxe-gold transition-colors">
                  09129129572
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-luxe-gold flex-shrink-0" />
                <a href="mailto:dollyziba@gmail.com" className="hover:text-luxe-gold transition-colors">
                  dollyziba@gmail.com
                </a>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="block text-[11px] uppercase tracking-luxury text-luxe-gold/80 mb-3">
                Follow The Maison
              </span>
              <div className="flex items-center space-x-3">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-luxe-ivory/5 border border-luxe-gold/30 flex items-center justify-center text-luxe-ivory hover:bg-luxe-burgundy hover:border-luxe-burgundy transition-all duration-300"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-luxe-ivory/5 border border-luxe-gold/30 flex items-center justify-center text-luxe-ivory hover:bg-luxe-burgundy hover:border-luxe-burgundy transition-all duration-300"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://tiktok.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-luxe-ivory/5 border border-luxe-gold/30 flex items-center justify-center text-luxe-ivory hover:bg-luxe-burgundy hover:border-luxe-burgundy transition-all duration-300"
                  aria-label="TikTok"
                >
                  <Music2 className="w-4 h-4" />
                </a>
                <a 
                  href="https://pinterest.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-luxe-ivory/5 border border-luxe-gold/30 flex items-center justify-center text-luxe-ivory hover:bg-luxe-burgundy hover:border-luxe-burgundy transition-all duration-300"
                  aria-label="Pinterest"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-luxe-ivory/60 font-light">
          <p>© {new Date().getFullYear()} ZINAT LUXE. All Rights Reserved. Crafted with intentional luxury.</p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-[11px] tracking-wider uppercase text-luxe-ivory/50">
            <span>Authentic Designer Quality</span>
            <span>•</span>
            <span>Personalized WhatsApp Checkout</span>
            <span>•</span>
            <span>Bespoke Nigerian Couture</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
