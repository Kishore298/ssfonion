import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONTACT, NAV_LINKS } from '../../data/navigation';
import { Button } from '../ui/Button';
import { MobileMenu } from './MobileMenu';

export function Navbar({ activeSectionId }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-shadow duration-200 border-b-2 border-outline ${
          isScrolled
            ? 'bg-surface/95 backdrop-blur-md shadow-[0_4px_16px_rgba(20,20,20,0.08)]'
            : 'bg-surface/98 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo + Nashik -> Tamil Nadu Label */}
          <a
            href="#hero"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md pr-1"
          >
            <div className="w-[52px] h-[52px] sm:w-[66px] sm:h-[66px] rounded-full bg-secondary border-2 border-outline overflow-hidden flex items-center justify-center shadow-brutal-sm shrink-0">
              <img
                src="/assets/ssf-logo.png"
                alt="SSF Onion Brand Emblem"
                className="w-full h-full object-contain scale-[1.5]"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-headline text-lg sm:text-headline-sm uppercase text-on-surface tracking-wide group-hover:text-primary transition-colors">
                {BUSINESS_CONTACT.brandName}
              </span>
              <span className="font-label text-[10px] sm:text-label-sm text-primary uppercase tracking-wider mt-0.5">
                {BUSINESS_CONTACT.routeTagline}
              </span>
            </div>
          </a>

          {/* Centre Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-2"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSectionId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 xl:px-3.5 py-2 rounded-full font-label text-xs xl:text-label-md whitespace-nowrap transition-colors duration-150 ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface hover:text-primary'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-secondary/75 border border-outline -z-10"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Button
              href="#lead-form"
              variant="primary"
              className="hidden min-[380px]:inline-flex px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-label-md whitespace-nowrap"
            >
              <span className="sm:hidden">Book Load</span>
              <span className="hidden sm:inline">Book Your Load</span>
            </Button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-container text-on-surface border-2 border-outline shadow-brutal-sm hover:bg-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {mobileOpen ? (
                <X className="w-5 h-5 text-primary" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5 text-on-surface" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSectionId={activeSectionId}
      />
    </>
  );
}
