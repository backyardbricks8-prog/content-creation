'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { getWhatsAppUrl, NAV_LINKS, STUDIO_CONTACT } from '@/lib/data';
import MagneticButton from './MagneticButton';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const whatsappUrl = getWhatsAppUrl();

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
          scrolled || mobileOpen
            ? 'border-b border-white/[0.08] bg-[#060608]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
        style={{
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
        }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Single-element wordmark */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:text-base sm:tracking-[0.16em]"
          >
            FALCON MEDIA
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center md:flex md:gap-4 lg:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:text-sm ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-blue-500"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Direct WhatsApp contact + primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${STUDIO_CONTACT.whatsappDisplay})`}
              title={`WhatsApp ${STUDIO_CONTACT.whatsappDisplay}`}
              className="hidden h-10 items-center justify-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-2.5 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#25D366]/60 hover:text-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] md:inline-flex xl:px-3"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>

            <div className="hidden md:block">
              <MagneticButton
                href="/contact"
                className="min-h-[40px] rounded-md bg-blue-600 px-3.5 py-2 text-xs font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-blue-500 lg:px-4"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 bg-zinc-900/80 text-white transition-colors active:scale-95 hover:border-white/30 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 top-16 z-40 flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto bg-[#060608] px-4 py-6 sm:px-6 md:hidden"
            style={{
              paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))',
              paddingLeft: 'max(1rem, env(safe-area-inset-left))',
              paddingRight: 'max(1rem, env(safe-area-inset-right))',
            }}
          >
            <nav aria-label="Mobile Menu Links" className="flex flex-col divide-y divide-white/[0.08]">
              {NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[46px] items-center justify-between px-2 py-2.5 font-display text-lg font-semibold tracking-tight transition-colors active:bg-white/[0.06] sm:py-3.5 sm:text-2xl ${
                      isActive ? 'text-blue-400' : 'text-white hover:text-zinc-300'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono-tabular text-xs text-zinc-500">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-[#25D366]/45 bg-[#0d1410] px-6 py-3 text-sm font-semibold text-white transition-colors active:bg-[#132018] hover:border-[#25D366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
                <span>WhatsApp · {STUDIO_CONTACT.whatsappDisplay}</span>
              </a>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors active:bg-blue-700 hover:bg-blue-500"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
