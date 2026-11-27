import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectProduct }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filtered = searchTerm.trim() === '' 
    ? [] 
    : PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.fabricDetails.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    <div className="fixed inset-0 z-50 bg-luxe-black/75 backdrop-blur-md flex flex-col p-4 sm:p-6 md:p-12 animate-fade-in">
      <div className="max-w-3xl w-full mx-auto flex flex-col h-full max-h-[85vh] bg-luxe-ivory border border-luxe-gold/40 shadow-2xl overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-luxe-black/10 flex items-center space-x-3 bg-luxe-white">
          <Search className="w-5 h-5 text-luxe-burgundy flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search dresses, two-piece sets, handbags, heels, accessories..."
            className="w-full bg-transparent text-sm sm:text-base font-sans text-luxe-black placeholder:text-luxe-black/40 focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="p-1 text-luxe-black/40 hover:text-luxe-black"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 text-luxe-black hover:text-luxe-burgundy transition-colors ml-2"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {searchTerm.trim() === '' ? (
            <div className="text-center py-12 space-y-4">
              <span className="text-[11px] uppercase tracking-luxury text-luxe-gold font-semibold block">
                Popular Inquiries
              </span>
              <div className="flex flex-wrap justify-center gap-2 max-w-md mx-auto">
                {['Empress Velvet Gown', 'Burgundy Tailored Suit', 'Quilted Flap Bag', 'Patent Pumps', 'Organza Blouse', 'Silk Scarf'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchTerm(tag)}
                    className="text-xs px-3.5 py-1.5 bg-luxe-white border border-luxe-black/15 hover:border-luxe-burgundy hover:text-luxe-burgundy transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-serif text-lg text-luxe-black">No products matching "{searchTerm}"</p>
              <p className="text-xs text-luxe-black/60 mt-1">Try searching for "dresses", "suits", "bags", or "heels"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((product) => (
                <div
                  key={product.id}
                  onClick={() => {
                    onSelectProduct(product);
                    onClose();
                  }}
                  className="flex space-x-3 p-3 bg-luxe-white border border-luxe-black/10 hover:border-luxe-gold cursor-pointer transition-all group"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-20 object-cover object-center flex-shrink-0"
                  />
                  <div className="flex flex-col justify-center flex-1">
                    <span className="text-[9px] uppercase tracking-luxury text-luxe-gold font-semibold">
                      {product.category}
                    </span>
                    <h4 className="font-serif text-sm font-medium text-luxe-black group-hover:text-luxe-burgundy line-clamp-1">
                      {product.name}
                    </h4>
                    <p className="text-xs font-semibold text-luxe-burgundy mt-1">
                      {product.priceFormatted}
                    </p>
                  </div>
                  <div className="flex items-center self-center pr-1 text-luxe-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
