'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getWhatsAppUrl, STUDIO_CONTACT } from '@/lib/data';

export default function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const whatsappUrl = getWhatsAppUrl();

  return (
    <div
      className="fixed z-40 flex flex-col items-center gap-3"
      style={{
        bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
        right: 'max(1.25rem, env(safe-area-inset-right))',
      }}
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.16 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0e0e12]/90 text-zinc-300 shadow-lg backdrop-blur-md transition-colors active:bg-blue-700 hover:border-blue-500/60 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Premium icon-only circular WhatsApp CTA with subtle hover pulse */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Falcon Media on WhatsApp (${STUDIO_CONTACT.whatsappDisplay})`}
        title={`WhatsApp: ${STUDIO_CONTACT.whatsappDisplay}`}
        className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#25D366]/60 bg-[#0d1410]/95 text-[#25D366] shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all duration-200 active:scale-95 hover:scale-105 hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#060608] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border border-[#25D366]/50 opacity-0 transition-opacity group-hover:animate-ping group-hover:opacity-60 motion-reduce:hidden"
        />
        <MessageCircle className="relative h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
