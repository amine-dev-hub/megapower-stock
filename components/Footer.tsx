'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Phone, MessageCircle, MapPin, Mail, Zap } from 'lucide-react';
import { COMPANY, WHATSAPP_URL, PHONE_URL } from '@/lib/constants';

const NAV_SECTIONS = [
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos', href: '#apropos' },
      { label: 'Nos univers', href: '#produits' },
      { label: 'Marques', href: '#marques' },
      { label: 'Pourquoi nous choisir', href: '#pourquoi' },
    ],
  },
  {
    title: 'Produits',
    links: [
      { label: 'Matériel électrique', href: '#produits' },
      { label: 'Vidéosurveillance', href: '#produits' },
      { label: 'Interphonie & accès', href: '#produits' },
      { label: 'Sécurité électronique', href: '#produits' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'WhatsApp', href: WHATSAPP_URL, external: true },
      { label: 'Téléphone', href: PHONE_URL },
      { label: 'Localisation', href: '#contact' },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-carbon-950 text-white overflow-hidden noise">
      {/* Top divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-electric-500 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-electric-900/30 via-carbon-950 to-carbon-950" />
      <div className="absolute inset-0 bg-grid-dark mask-radial opacity-30 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-electric-600/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Main footer content */}
        <div className="pt-20 lg:pt-28 pb-14">
          {/* Big branding line */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16 lg:mb-20"
          >
            <div className="flex items-center gap-6 mb-6">
              <div className="relative w-20 h-20 lg:w-32 lg:h-32 flex-shrink-0">
                <Image
                  src="/assets/logo.png"
                  alt="Mega Power Stock"
                  fill
                  className="object-contain"
                />
              </div>
              <h2 className="font-display font-bold text-display-lg leading-none tracking-tight">
                <span className="text-white">MEGA</span>
                <span className="text-gradient-electric">POWER</span>
              </h2>
            </div>
            <p className="font-mono text-sm tracking-[0.2em] uppercase text-electric-300">
              — Stock · Distribution B2B · Tunisie
            </p>
          </motion.div>

          {/* Columns */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Logo + description column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-14 h-14 bg-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/10">
                  <Image
                    src="/assets/logo.png"
                    alt="Mega Power Stock"
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-xl leading-none">
                    Mega Power Stock
                  </p>
                  <p className="text-xs text-steel-400 mt-1">
                    Partenaire technique des professionnels
                  </p>
                </div>
              </div>

              <p className="text-steel-300 leading-relaxed mb-8 max-w-md">
                Société de distribution B2B spécialisée en matériel électrique,
                sécurité électronique et solutions techniques pour le bâtiment.
                Basés à Sousse, au service des professionnels de toute la Tunisie.
              </p>

              {/* Contact quick */}
              <div className="space-y-3">
                <a
                  href={PHONE_URL}
                  className="flex items-center gap-3 text-sm text-steel-300 hover:text-electric-300 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-electric-500 group-hover:border-electric-500 transition-colors">
                    <Phone className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="font-mono">{COMPANY.phone}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-steel-300 hover:text-electric-300 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-electric-500 group-hover:border-electric-500 transition-colors">
                    <MessageCircle className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  WhatsApp · Réponse rapide
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 text-sm text-steel-300 hover:text-electric-300 transition-colors group"
                >
                  <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-electric-500 group-hover:border-electric-500 transition-colors">
                    <Mail className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="font-mono">{COMPANY.email}</span>
                </a>
                <div className="flex items-start gap-3 text-sm text-steel-300">
                  <span className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                  <span className="leading-relaxed pt-1.5">
                    {COMPANY.address.street}
                    <br />
                    {COMPANY.address.city} {COMPANY.address.postal}, {COMPANY.address.country}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Nav columns */}
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10">
              {NAV_SECTIONS.map((section, sectionIndex) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 + sectionIndex * 0.1 }}
                >
                  <h3 className="font-mono text-xs tracking-[0.2em] uppercase text-electric-400 mb-5">
                    — {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...((link as any).external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="text-sm text-steel-300 hover:text-white transition-colors duration-300 inline-flex items-center gap-1.5 group"
                        >
                          <span className="w-0 h-px bg-electric-400 group-hover:w-4 transition-all duration-300" />
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="divider-electric opacity-40" />

        {/* Bottom bar */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs text-steel-500 font-mono tracking-wider"
          >
            © {year} Mega Power Stock · Tous droits réservés.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2 text-xs text-steel-500 font-mono tracking-wider"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-pulse" />
            <span>Basé à Sousse · Tunisie · Distribution B2B</span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
