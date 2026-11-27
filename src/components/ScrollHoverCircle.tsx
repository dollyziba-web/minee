import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollHoverCircle: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
      setIsVisible(window.scrollY > 260);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  // SVG circle calculations (viewBox 48x48, center 24, radius 20, circumference ~125.66)
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <aside 
      aria-label="Scroll to top"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 transition-all duration-500 ease-out animate-fade-in"
    >
      <button
        onClick={scrollToTop}
        className="group relative w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#F8ECE6]/95 backdrop-blur-md shadow-xl border border-[#C58D50]/40 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:bg-[#7B1528] hover:border-[#7B1528] focus:outline-none"
        aria-label="Scroll back to top"
        title="Scroll to Top"
      >
        {/* SVG Circular Progress Track */}
        <svg 
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-1"
          viewBox="0 0 48 48"
        >
          {/* Background track circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-[#C58D50]/25"
            strokeWidth="2"
            fill="transparent"
          />
          {/* Animated active progress circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-[#C58D50] group-hover:stroke-[#FFF8F3] transition-all duration-150"
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
          />
        </svg>

        {/* Center Arrow Icon */}
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#7B1528] group-hover:text-white transition-all duration-300 group-hover:-translate-y-0.5" />

        {/* Floating Tooltip on Hover */}
        <span className="absolute -top-7 right-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none bg-[#292525] text-white text-[9.5px] font-sans tracking-luxury uppercase px-2 py-0.5 rounded shadow whitespace-nowrap">
          Top
        </span>
      </button>
    </aside>
  );
};
