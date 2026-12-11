import React, { useState, useEffect, useRef } from 'react';
import { Menu, Phone, X, MessageCircle, ChevronRight } from 'lucide-react';
import SlkLogo from './SlkLogo';
import { BUSINESS_INFO, NAV_ITEMS, buildWhatsAppUrl } from '../data/businessInfo';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const headerHeight = headerRef.current?.getBoundingClientRect().height || 72;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-slate-100 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(7,29,73,0.08)]' : 'shadow-xs'
        }`}
      >
        <div className="slk-container">
          <div className="flex items-center justify-between h-18 sm:h-20 gap-2 sm:gap-4">
            {/* Brand Logo */}
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, 'home')}
              aria-label="SLK Packers and Movers — Back to top"
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E51E26] rounded-lg"
            >
              <SlkLogo variant="light" />
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-[15px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E51E26] rounded-sm ${
                      isActive
                        ? 'text-[#071D49] font-bold'
                        : 'text-[#34415B] hover:text-[#071D49]'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-1.5 h-[3px] rounded-full bg-[#E51E26] transition-transform duration-200 origin-center ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA + Mobile Hamburger */}
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="hidden sm:inline-flex items-center gap-2 bg-[#E51E26] hover:bg-[#C8161E] text-white font-bold text-sm lg:text-[15px] px-5 lg:px-6 py-2.5 rounded-full shadow-[0_4px_14px_rgba(229,30,38,0.28)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071D49]"
              >
                <Phone className="w-4 h-4 fill-current" />
                <span>Call Now</span>
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#071D49] hover:bg-[#EFF4FC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E51E26]"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer + Backdrop (outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="lg:hidden fixed inset-0 top-18 sm:top-20 bg-[#071D49]/35 backdrop-blur-2xs z-40"
          />
          <div
            id="mobile-navigation"
            className="lg:hidden fixed inset-x-0 top-18 sm:top-20 z-50 border-t border-slate-100 bg-white shadow-xl max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="slk-container py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EFF4FC] text-[#071D49] font-bold border-l-4 border-[#E51E26]'
                        : 'text-[#34415B] hover:bg-slate-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight
                      className={`w-4 h-4 ${isActive ? 'text-[#E51E26]' : 'text-[#64748B]'}`}
                    />
                  </a>
                );
              })}

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-3 pt-4 mt-2 border-t border-slate-100">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#E51E26] hover:bg-[#C8161E] text-white font-bold text-sm py-3 px-4 rounded-full shadow-sm"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#229F4A] hover:bg-[#1B843D] text-white font-bold text-sm py-3 px-4 rounded-full shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
