import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { generateGeneralWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppFloatingBadge: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <aside 
      aria-label="WhatsApp Concierge" 
      className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 flex items-center space-x-2.5 pointer-events-auto"
    >
      <a
        href={generateGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 sm:w-13 sm:h-13 p-3 bg-[#7B1528] text-white rounded-full shadow-2xl hover:bg-[#671C27] border border-[#C58D50]/50 flex items-center justify-center transition-all duration-300 hover:scale-105 group"
        aria-label="Chat with Zinat Luxe on WhatsApp"
        title="Direct WhatsApp Concierge (09129129572)"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#C58D50] group-hover:scale-110 transition-transform" />
      </a>

      {showTooltip && (
        <div className="hidden sm:flex items-center space-x-2 bg-white/95 text-[#292525] py-1.5 px-3.5 border border-[#C58D50]/35 shadow-lg rounded-full text-xs font-medium animate-fade-in backdrop-blur-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Concierge Online</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-[#292525]/40 hover:text-[#292525] ml-1"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
};
