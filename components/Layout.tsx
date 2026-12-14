import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ENABLE_SUMMER_MOMENTUM, IS_WRK30_PREVIEW_ACTIVE } from '../constants';
import { Footer } from './Footer';
import { trackCorporateEnquiryClick } from '../utils/analytics';

const SUMMER_BANNER_DISMISSED_KEY = 'wrk_summer_momentum_banner_dismissed';
const WRK30_PREVIEW_BANNER_DISMISSED_KEY = 'wrk_wrk30_preview_banner_dismissed';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isBannerDismissed, setIsBannerDismissed] = useState(false);
  const [isPreviewBannerDismissed, setIsPreviewBannerDismissed] = useState(false);
  const location = useLocation();
  const isCorporatePage =
    location.pathname === '/corporate-wellness' ||
    location.pathname === '/corporate-wellness/' ||
    location.pathname === '/corporate' ||
    location.pathname === '/corporate/';
  const isTransparentHero = !location.pathname.startsWith('/admin');

  // Restore banner dismissal state on client only (safe for SSR/prerender)
  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        if (window.sessionStorage.getItem(SUMMER_BANNER_DISMISSED_KEY) === 'true') {
          setIsBannerDismissed(true);
        }
        if (window.sessionStorage.getItem(WRK30_PREVIEW_BANNER_DISMISSED_KEY) === 'true') {
          setIsPreviewBannerDismissed(true);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleDismissBanner = () => {
    if (IS_WRK30_PREVIEW_ACTIVE) {
      setIsPreviewBannerDismissed(true);
    } else {
      setIsBannerDismissed(true);
    }
    try {
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(
          IS_WRK30_PREVIEW_ACTIVE ? WRK30_PREVIEW_BANNER_DISMISSED_KEY : SUMMER_BANNER_DISMISSED_KEY,
          'true'
        );
      }
    } catch {
      // Ignore storage access errors
    }
  };
  
  // Close menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Track scroll position for transparent navbar over hero
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDiscoveryNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackCorporateEnquiryClick({
      action: 'nav_cta_clicked',
      source_page: typeof window !== 'undefined' ? window.location.pathname : '/corporate-wellness',
    });
    if (isCorporatePage) {
      e.preventDefault();
      setIsMenuOpen(false);
      const target = document.getElementById('discovery-call');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const headerBgClass = isTransparentHero && !isScrolled
    ? 'bg-gradient-to-b from-forest-deep/70 to-forest-deep/20 backdrop-blur-[2px] border-b border-cream/15 text-cream'
    : 'bg-cream/95 backdrop-blur-md border-b border-forest/10 text-forest';

  const wordmarkClass = isTransparentHero && !isScrolled
    ? 'text-cream'
    : 'text-forest';

  const navLinkClass = isTransparentHero && !isScrolled
    ? 'text-cream/90 hover:text-cream'
    : 'text-forest/80 hover:text-forest';

  const contactBtnClass = isCorporatePage
    ? 'bg-[#C6E24A] text-[#18181B] hover:brightness-95 border border-[#18181B]/15'
    : 'bg-citron text-forest hover:brightness-95 border border-forest/20';

  const showPreviewBanner = IS_WRK30_PREVIEW_ACTIVE && !isPreviewBannerDismissed && !isCorporatePage;
  const showSummerBanner = !IS_WRK30_PREVIEW_ACTIVE && ENABLE_SUMMER_MOMENTUM && !isBannerDismissed && !isCorporatePage;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-forest transition-colors duration-300 overflow-x-clip selection:bg-forest selection:text-cream">
      
      {/* WRK30 Announcement Bar */}
      {showPreviewBanner && (
        <div
          role="region"
          aria-label="WRK30 free 30-day foundation announcement"
          className="bg-[#0F172A] text-[#F8FAFC] py-2 px-3 md:px-8 text-[11px] sm:text-xs font-medium tracking-wider uppercase z-[60] relative border-b border-[#F8FAFC]/15"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <p className="flex-1 text-left sm:text-center leading-snug">
              <Link
                to="/wrk30"
                className="hover:text-[#34D399] transition-colors"
              >
                <span className="sm:hidden">
                  WRK30 • FREE 30-DAY FOUNDATION • HOME OR GYM{' '}
                  <span className="font-semibold text-[#34D399] underline underline-offset-4 whitespace-nowrap ml-1">
                    Start Free →
                  </span>
                </span>
                <span className="hidden sm:inline">
                  WRK30 • FREE 30-DAY FOUNDATION • HOME OR GYM OPTIONS INSIDE THE WRK TRAINING APP{' '}
                  <span className="font-semibold text-[#34D399] underline underline-offset-4 whitespace-nowrap ml-1.5">
                    Start Free →
                  </span>
                </span>
              </Link>
            </p>
            <button
              type="button"
              onClick={handleDismissBanner}
              aria-label="Dismiss WRK30 announcement"
              className="shrink-0 p-1 -mr-1 text-[#F8FAFC]/80 hover:text-[#F8FAFC] transition-colors rounded-md"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Summer Momentum Announcement Bar */}
      {showSummerBanner && (
        <div
          role="region"
          aria-label="Summer Momentum 6-week intake announcement"
          className="bg-[#1B3B2B] text-[#FAF7F2] py-2 px-3 md:px-8 text-xs font-medium tracking-wide z-[60] relative border-b border-cream/15"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <p className="flex-1 text-left sm:text-center leading-snug">
              <span className="sm:hidden">
                SUMMER MOMENTUM: 30 Nov – 8 Jan · A sustainable plan for GLP-1 users.{' '}
                <Link
                  to="/summer-momentum"
                  className="font-semibold text-citron underline underline-offset-4 whitespace-nowrap ml-1"
                >
                  Learn more →
                </Link>
              </span>
              <span className="hidden sm:inline">
                Summer Momentum (30 Nov - 8 Jan): A sustainable movement &amp; festive coping plan for GLP-1 users, $149 NZD.{' '}
                <Link
                  to="/summer-momentum"
                  className="inline-flex items-center font-semibold text-citron underline underline-offset-4 whitespace-nowrap ml-1"
                >
                  Learn more →
                </Link>
              </span>
            </p>
            <button
              type="button"
              onClick={handleDismissBanner}
              aria-label="Dismiss Summer Momentum announcement"
              className="shrink-0 p-1 -mr-1 text-[#FAF7F2]/80 hover:text-[#FAF7F2] transition-colors rounded-md"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className={`sticky top-0 w-full z-50 transition-all duration-300 h-14 md:h-[72px] ${isTransparentHero ? '-mb-14 md:-mb-[72px]' : ''} ${headerBgClass}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex items-center justify-between gap-8">
          
          {/* Logo / Wordmark */}
          <Link to="/" className="block hover:opacity-80 transition-opacity flex-shrink-0" aria-label="Home">
             <span className={`font-serif text-xl sm:text-2xl font-bold tracking-tight uppercase transition-colors whitespace-nowrap shrink-0 ${wordmarkClass}`}>WRK</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-grow justify-end items-center space-x-6 lg:space-x-8">
            <Link to="/coaching" className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${navLinkClass}`}>Coaching</Link>
            <Link to="/plans" className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${navLinkClass}`}>Plans</Link>
            <Link to="/glp-1" className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${navLinkClass}`}>GLP-1</Link>
            <Link to="/corporate-wellness" className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${navLinkClass}`}>Corporate</Link>
            <Link to="/blog" className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-4 ${navLinkClass}`}>Articles</Link>
            {isCorporatePage ? (
              <Link
                to="/corporate-wellness#discovery-call"
                onClick={handleDiscoveryNavClick}
                className={`${contactBtnClass} rounded-lg px-4 py-2 text-xs font-bold tracking-wide transition-all whitespace-nowrap shrink-0 shadow-sm`}
              >
                Book a Discovery Call
              </Link>
            ) : (
              <Link to="/book" className={`${contactBtnClass} rounded-md px-4 py-2 text-xs uppercase tracking-wider font-semibold transition-all whitespace-nowrap shrink-0 shadow-sm`}>Book a Chat</Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center ml-4">
            <button 
              className={`flex items-center justify-center min-w-[44px] min-h-[44px] -my-2 -mr-2 transition-colors ${wordmarkClass}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-forest-deep/50 z-[65] md:hidden backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
      <div 
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-[360px] bg-cream z-[70] transform transition-transform duration-300 ease-in-out md:hidden flex flex-col pt-16 border-l border-forest/15 shadow-2xl ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
         <button 
           className="absolute top-3 right-3 flex items-center justify-center min-w-[44px] min-h-[44px] text-forest"
           onClick={() => setIsMenuOpen(false)}
           aria-label="Close Navigation"
         >
           <X size={24} />
         </button>
         
          <div className="flex flex-col py-4 overflow-y-auto flex-grow">
           <Link onClick={() => setIsMenuOpen(false)} to="/" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             Home
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/coaching" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             Coaching
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/plans" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             Plans
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/glp-1" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             GLP-1
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/corporate-wellness" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             Corporate
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/blog" className="h-[52px] flex items-center px-6 text-lg font-serif text-forest hover:bg-quiet transition-colors">
             Articles
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/for-referrers" className="h-[48px] flex items-center px-6 text-base text-forest/80 hover:bg-quiet transition-colors border-t border-forest/10 mt-2">
             For Referrers
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/about" className="h-[48px] flex items-center px-6 text-base text-forest/80 hover:bg-quiet transition-colors">
             About Hayden
           </Link>
           <Link onClick={() => setIsMenuOpen(false)} to="/tools" className="h-[48px] flex items-center px-6 text-base text-forest/80 hover:bg-quiet transition-colors">
             Calculators &amp; Tools
           </Link>
           <div className="px-6 pt-4">
             {isCorporatePage ? (
               <Link
                 onClick={handleDiscoveryNavClick}
                 to="/corporate-wellness#discovery-call"
                 className="block text-center bg-[#C6E24A] text-[#18181B] hover:brightness-95 border border-[#18181B]/15 rounded-lg px-4 py-3 text-sm font-bold transition-all shadow-sm"
               >
                 Book a Discovery Call
               </Link>
             ) : (
               <Link onClick={() => setIsMenuOpen(false)} to="/book" className="block text-center bg-citron text-forest hover:brightness-95 border border-forest/20 rounded-md px-4 py-3 text-xs uppercase tracking-wider font-semibold transition-all shadow-sm">
                 Book a Chat
               </Link>
             )}
           </div>
         </div>
      </div>

      <main className={`flex-grow overflow-x-clip ${isTransparentHero ? 'pt-0' : 'pt-2 md:pt-8'} bg-cream`}>
        {children}
      </main>

      <Footer />
    </div>
  );
};
