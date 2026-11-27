import React, { useEffect, useState } from 'react';

export const LuxuryCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer (desktop mouse/trackpad)
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    let hasMoved = false;

    const handleMouseMove = (e: MouseEvent) => {
      if (!hasMoved) {
        hasMoved = true;
        setTrailingPos({ x: e.clientX, y: e.clientY });
      }
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleScroll = () => {
      // Keep hover state synchronized while scrolling
      if (isVisible) {
        const elem = document.elementFromPoint(position.x, position.y);
        const interactive = elem?.closest('button, a, input, select, textarea, .group, [role="button"], img');
        setIsHovered(!!interactive);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('button, a, input, select, textarea, .group, [role="button"], img');
      setIsHovered(!!interactive);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isVisible, position.x, position.y]);

  // Smooth fluid trailing animation for the hover circle
  useEffect(() => {
    let animationFrameId: number;

    const loop = () => {
      setTrailingPos((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.22,
          y: prev.y + dy * 0.22,
        };
      });
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed pointer-events-none z-50 rounded-full transition-all duration-300 ease-out hidden md:block"
      style={{
        width: isHovered ? '52px' : '30px',
        height: isHovered ? '52px' : '30px',
        transform: `translate3d(${trailingPos.x - (isHovered ? 26 : 15)}px, ${trailingPos.y - (isHovered ? 26 : 15)}px, 0)`,
        border: isHovered ? '1.5px solid #7B1528' : '1px solid rgba(197, 141, 80, 0.65)',
        backgroundColor: isHovered ? 'rgba(123, 21, 40, 0.08)' : 'transparent',
        boxShadow: isHovered ? '0 0 14px rgba(123, 21, 40, 0.18)' : 'none',
        backdropFilter: isHovered ? 'blur(1px)' : 'none',
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
};
