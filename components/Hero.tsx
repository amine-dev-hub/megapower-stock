'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { ArrowUpRight, MessageCircle, Zap, ShieldCheck, Cable } from 'lucide-react';
import { COMPANY, WHATSAPP_URL } from '@/lib/constants';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] pt-28 lg:pt-32 pb-20 lg:pb-28 overflow-hidden bg-carbon-950 noise"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-carbon-950 via-electric-900/40 to-carbon-900" />
      <div className="absolute inset-0 bg-grid-dark mask-radial opacity-60" />

      {/* Animated glow orbs */}
      <motion.div
        style={{ y: y1 }}
        className="absolute top-20 -right-40 w-[600px] h-[600px] rounded-full bg-electric-500/20 blur-[120px] pointer-events-none"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-electric-400/15 blur-[100px] pointer-events-none"
      />

      {/* Vertical line decorations */}
      <div className="absolute inset-y-0 left-[12%] w-px bg-gradient-to-b from-transparent via-electric-500/20 to-transparent hidden lg:block" />
      <div className="absolute inset-y-0 right-[12%] w-px bg-gradient-to-b from-transparent via-electric-500/20 to-transparent hidden lg:block" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"
      >
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left column — text */}
          <div className="lg:col-span-7">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 pl-2 pr-4 py-2 rounded-full border border-electric-500/30 bg-electric-500/10 backdrop-blur-sm mb-8"
            >
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-electric-500">
                <Zap className="w-3.5 h-3.5 text-white" strokeWidth={3} fill="white" />
              </span>
              <span className="text-xs font-mono tracking-[0.15em] uppercase text-electric-100">
                Distribution B2B · Sousse, Tunisie
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-display-xl text-white leading-[0.95] tracking-tight"
            >
              L'énergie qui<br />
              alimente vos{' '}
              <span className="relative inline-block">
                <span className="text-gradient-electric">projets</span>
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 1.2 }}
                  viewBox="0 0 300 20"
                  className="absolute -bottom-2 left-0 w-full h-3"
                >
                  <motion.path
                    d="M 5 15 Q 150 5, 295 15"
                    stroke="url(#heroUnderline)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="heroUnderline" x1="0" x2="1">
                      <stop offset="0%" stopColor="#0066FF" />
                      <stop offset="100%" stopColor="#80B3FF" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 text-lg lg:text-xl text-steel-200 max-w-xl leading-relaxed"
            >
              Distributeur de référence en{' '}
              <span className="text-white font-medium">matériel électrique</span> et{' '}
              <span className="text-white font-medium">sécurité électronique</span> pour
              installateurs, revendeurs, intégrateurs et bureaux d'études.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center gap-2 px-7 py-4 bg-white text-carbon-900 rounded-full font-semibold text-base overflow-hidden transition-all duration-300 hover:shadow-glow-blue"
              >
                <span className="relative z-10">Nous contacter</span>
                <ArrowUpRight
                  className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2.5}
                />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 border-2 border-white/20 text-white rounded-full font-semibold text-base backdrop-blur-sm transition-all duration-300 hover:border-electric-400 hover:bg-electric-500/10"
              >
                <MessageCircle className="w-5 h-5" strokeWidth={2.5} />
                WhatsApp direct
              </a>
            </motion.div>

            {/* Trust micro-row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="mt-12 flex flex-wrap items-center gap-6 lg:gap-8"
            >
              {[
                { Icon: Zap, label: 'Matériel électrique' },
                { Icon: ShieldCheck, label: 'Sécurité électronique' },
                { Icon: Cable, label: 'Câblage & accessoires' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 text-steel-300">
                  <Icon className="w-4 h-4 text-electric-400" strokeWidth={2.5} />
                  <span className="text-sm font-medium">{label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column — product showcase image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.05, y: -10 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full h-full">
              {/* Glowing frame */}
              <div className="absolute -inset-8 rounded-3xl bg-gradient-to-br from-electric-500/25 via-electric-400/8 to-transparent blur-3xl" />

              {/* Product Image with animation */}
              <motion.div 
                className="relative rounded-3xl overflow-hidden shadow-premium"
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Image
                  src="/assets/products-showcase.png"
                  alt="Produits Megapower"
                  width={2000}
                  height={1024}
                  className="w-full h-auto object-contain"
                  priority
                  draggable={false}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating stat chip - brands (over image) */}
      <motion.div
        initial={{ opacity: 0, x: 30, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 1 }}
        className="hidden sm:block absolute top-1/4 right-12 lg:right-20 z-20"
      >
        <div className="px-6 py-5 rounded-2xl bg-white shadow-premium border border-steel-100">
          <p className="text-xs font-mono tracking-[0.15em] uppercase text-electric-600 mb-2">
            Marques partenaires
          </p>
          <p className="font-display font-bold text-2xl text-carbon-900">
            6+ leaders
          </p>
          <p className="text-xs text-steel-500">UNV · CHINT · COMELIT…</p>
        </div>
      </motion.div>

      {/* Floating availability chip - right */}
      <motion.div
        initial={{ opacity: 0, x: 30, y: -30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 1.2 }}
        className="hidden sm:block absolute bottom-1/4 right-8 lg:right-16 z-10"
      >
        <div className="px-5 py-4 rounded-2xl bg-electric-500 text-white shadow-glow-blue border border-electric-400">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <p className="text-xs font-mono tracking-[0.15em] uppercase">
              En stock
            </p>
          </div>
          <p className="font-display font-bold text-lg leading-tight">
            Disponibilité<br />immédiate
          </p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-steel-400">
          Découvrir
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-electric-400 to-transparent"
        />
      </motion.div>
    </section>
  );
}
