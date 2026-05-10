'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { WHATSAPP_URL, COMPANY } from '@/lib/constants';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);
  const [hasShownTooltip, setHasShownTooltip] = useState(false);

  // Show after scroll starts
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-pop tooltip once after 3s
  useEffect(() => {
    if (visible && !hasShownTooltip) {
      const timer = setTimeout(() => {
        setTooltipOpen(true);
        setHasShownTooltip(true);
        setTimeout(() => setTooltipOpen(false), 5000);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [visible, hasShownTooltip]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 30 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-40"
        >
          <div className="relative">
            {/* Tooltip card */}
            <AnimatePresence>
              {tooltipOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-full right-0 mb-4 w-[280px] sm:w-[320px] bg-white rounded-2xl shadow-premium border border-steel-100 overflow-hidden"
                >
                  <button
                    onClick={() => setTooltipOpen(false)}
                    className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full bg-steel-100 hover:bg-steel-200 transition-colors"
                    aria-label="Fermer"
                  >
                    <X className="w-3.5 h-3.5 text-steel-700" strokeWidth={2.5} />
                  </button>
                  <div className="p-5 pr-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-electric-500 animate-pulse" />
                      <span className="text-xs font-mono tracking-[0.15em] uppercase text-electric-600">
                        En ligne
                      </span>
                    </div>
                    <p className="font-display font-semibold text-base text-carbon-900 mb-1 leading-tight">
                      Besoin d'un devis rapide ?
                    </p>
                    <p className="text-sm text-steel-600 leading-relaxed">
                      Écrivez-nous sur WhatsApp, nous vous répondons dans les
                      meilleurs délais.
                    </p>
                  </div>
                  {/* Arrow pointer */}
                  <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white border-b border-r border-steel-100 rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating button */}
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Contacter ${COMPANY.name} sur WhatsApp`}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="group relative flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-gradient-to-br from-electric-500 to-electric-700 text-white shadow-glow-blue overflow-hidden"
            >
              {/* Pulse ring */}
              <span className="absolute inset-0 rounded-full bg-electric-500 animate-ping opacity-30" />
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-electric-400 to-electric-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <MessageCircle
                className="relative w-6 h-6 lg:w-7 lg:h-7"
                strokeWidth={2.5}
                fill="currentColor"
              />

              {/* Notification badge */}
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-white border-2 border-electric-500 flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-electric-600" />
              </span>
            </motion.a>

            {/* Desktop label (shows on hover) */}
            <div className="hidden lg:block absolute right-full top-1/2 -translate-y-1/2 mr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="px-4 py-2 bg-carbon-900 text-white text-sm font-medium rounded-full whitespace-nowrap shadow-lg">
                Contacter sur WhatsApp
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
