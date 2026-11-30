import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Share, PlusSquare } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export const PWAInstallPrompt: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Check if app is already running in standalone/installed mode
    const isStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    if (isStandalone) {
      return; // Already running as an installed app
    }

    // Check if dismissed recently (within 7 days)
    const dismissedTime = localStorage.getItem('zinat_pwa_prompt_dismissed');
    if (dismissedTime && Date.now() - parseInt(dismissedTime, 10) < 7 * 24 * 60 * 60 * 1000) {
      return;
    }

    // Detect iOS devices (iPhone, iPad)
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isAppleDevice = /iphone|ipad|ipod/.test(userAgent) && !(window as unknown as { MSStream?: unknown }).MSStream;
    setIsIOS(isAppleDevice);

    // Capture standard PWA install prompt (Chrome, Edge, Samsung Internet, Android)
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      // Wait 3 seconds before gently displaying prompt to not interrupt first impression
      setTimeout(() => {
        setIsVisible(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // If on iOS and not dismissed, show prompt after 5 seconds
    if (isAppleDevice) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 5000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSInstructions(true);
      return;
    }

    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    if (choiceResult.outcome === 'accepted') {
      console.log('[Zinat Luxe PWA] User accepted the install prompt');
      setIsVisible(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setShowIOSInstructions(false);
    localStorage.setItem('zinat_pwa_prompt_dismissed', Date.now().toString());
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 animate-fade-in">
      <div className="bg-[#171414] text-white p-4 sm:p-5 rounded-xs shadow-2xl border border-[#B99462]/40 backdrop-blur-md relative overflow-hidden">
        
        {/* Subtle Luxury Gold Corner Highlight */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#B99462]/10 to-transparent pointer-events-none" />

        <div className="flex items-start space-x-3.5">
          {/* App Icon */}
          <img 
            src="/icons/icon-192x192.png" 
            alt="ZINAT LUXE App" 
            className="w-12 h-12 rounded-xs border border-[#B99462]/50 shadow-md shrink-0 object-cover" 
          />

          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#B99462] font-semibold">
                Official Mobile App
              </span>
            </div>
            <h4 className="font-serif text-base sm:text-lg font-medium text-white tracking-wide leading-tight mt-0.5">
              Install ZINAT LUXE
            </h4>
            <p className="text-xs text-white/75 mt-1 leading-snug font-light">
              Add to your device for fast luxury shopping, instant order updates, and offline access.
            </p>

            {/* iOS Specific Instructions Accordion */}
            {showIOSInstructions && (
              <div className="mt-3 p-3 bg-white/5 border border-[#B99462]/30 rounded-xs text-[11px] text-white/90 space-y-2">
                <div className="flex items-center space-x-2 text-[#B99462] font-semibold">
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>How to install on iPhone & iPad:</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-4 h-4 rounded-full bg-[#7B1528] text-white text-[10px] flex items-center justify-center font-bold">1</span>
                  <span>Tap the <strong>Share</strong> button <Share className="w-3.5 h-3.5 inline mx-0.5 text-[#B99462]" /> at the bottom of Safari.</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="w-4 h-4 rounded-full bg-[#7B1528] text-white text-[10px] flex items-center justify-center font-bold">2</span>
                  <span>Scroll down and select <strong>Add to Home Screen</strong> <PlusSquare className="w-3.5 h-3.5 inline mx-0.5 text-[#B99462]" />.</span>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="mt-3.5 flex items-center space-x-2.5">
              <button
                onClick={handleInstallClick}
                className="px-4 py-2 bg-[#7B1528] hover:bg-[#B99462] text-white text-[11px] font-semibold tracking-luxury uppercase transition-all duration-300 shadow-sm flex items-center space-x-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isIOS ? 'Install on iPhone' : 'Install App'}</span>
              </button>
              
              <button
                onClick={handleDismiss}
                className="px-3 py-2 bg-transparent hover:bg-white/10 text-white/70 hover:text-white text-[11px] font-sans tracking-luxury uppercase transition-colors"
              >
                Not Now
              </button>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="p-1 text-white/50 hover:text-white transition-colors"
            aria-label="Dismiss install banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
