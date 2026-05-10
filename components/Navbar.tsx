'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { COMPANY, WHATSAPP_URL, PHONE_URL } from '@/lib/constants';

const NAV_LINKS = [
  { href: '#apropos', label: 'À propos' },
  { href: '#produits', label: 'Nos univers' },
  { href: '#marques', label: 'Marques' },
  { href: '#pourquoi', label: 'Pourquoi nous' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-electric-100 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <nav className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              aria-label="Mega Power Stock - Accueil"
            >
              <div className="relative w-32 h-32 lg:w-40 lg:h-40 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/assets/logo.png"
                  alt="Mega Power Stock"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
              <div className="hidden sm:flex flex-col leading-none">
                <span className="relative font-display font-black text-lg lg:text-2xl tracking-[0.15em] text-carbon-900 uppercase"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #0066FF 0%, #00D9FF 50%, #0066FF 100%)',
                    backgroundSize: '200% auto',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 8px rgba(0, 102, 255, 0.3))',
                    letterSpacing: '0.05em',
                  }}
                >
                  MEGA POWER
                </span>
                <span className="font-mono text-[10px] lg:text-[11px] tracking-[0.2em] text-electric-600 uppercase">
                  Stock · Tunisie
                </span>
              </div>
            </a>

            {/* Desktop nav */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative px-4 py-2 text-sm font-medium text-steel-700 hover:text-electric-600 transition-colors duration-300 group"
                  >
                    {link.label}
                    <span className="absolute inset-x-4 bottom-1 h-px bg-electric-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={PHONE_URL}
                className="flex items-center gap-2 text-sm font-medium text-carbon-900 hover:text-electric-600 transition-colors"
              >
                <Phone className="w-4 h-4" strokeWidth={2.5} />
                <span className="font-mono tracking-tight">{COMPANY.phone}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-carbon-900 text-white text-sm font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-glow-blue-sm"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-electric-600 to-electric-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <MessageCircle className="relative w-4 h-4" strokeWidth={2.5} />
                <span className="relative">WhatsApp</span>
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full bg-carbon-900 text-white"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </motion.div>
              </AnimatePresence>
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-carbon-900/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 bottom-0 w-[88%] max-w-sm bg-white shadow-2xl flex flex-col"
            >
              <div className="h-20 border-b border-steel-100" />
              <nav className="flex-1 px-6 py-8 overflow-y-auto">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-4 border-b border-steel-100 text-lg font-display font-medium text-carbon-900 hover:text-electric-600 transition-colors"
                      >
                        {link.label}
                        <span className="text-electric-500 font-mono text-xs">
                          0{NAV_LINKS.indexOf(link) + 1}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-10 space-y-3">
                  <a
                    href={PHONE_URL}
                    className="flex items-center justify-center gap-2 w-full py-4 border-2 border-carbon-900 rounded-full font-semibold text-carbon-900"
                  >
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                    {COMPANY.phone}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 bg-electric-500 text-white rounded-full font-semibold shadow-glow-blue-sm"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                    Contacter sur WhatsApp
                  </a>
                </div>

                <div className="mt-10 pt-6 border-t border-steel-100">
                  <p className="text-xs font-mono tracking-wider uppercase text-steel-500 mb-2">
                    Adresse
                  </p>
                  <p className="text-sm text-steel-700 leading-relaxed">
                    {COMPANY.address.street}
                    <br />
                    {COMPANY.address.city} {COMPANY.address.postal}, {COMPANY.address.country}
                  </p>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
