'use client';

import { motion } from 'framer-motion';
import { Phone, MessageCircle, MapPin, Clock, Mail, ArrowUpRight } from 'lucide-react';
import { COMPANY, WHATSAPP_URL, PHONE_URL } from '@/lib/constants';

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-36 bg-gradient-to-b from-white via-steel-50 to-white overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-30 pointer-events-none" />
      <div className="absolute top-20 -left-40 w-[500px] h-[500px] rounded-full bg-electric-100/60 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-20 -right-40 w-[500px] h-[500px] rounded-full bg-electric-200/40 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-electric-500" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-600">
              Contact · 06
            </span>
            <div className="h-px w-12 bg-electric-500" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-display-md text-carbon-900 leading-tight mb-6"
          >
            Parlons de votre <span className="text-gradient-electric">projet</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-steel-600 leading-relaxed"
          >
            Besoin d'un devis, d'un conseil technique ou d'une information produit ?
            Notre équipe vous répond rapidement.
          </motion.p>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Big WhatsApp card */}
          <motion.a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group lg:col-span-7 relative p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-electric-600 via-electric-700 to-electric-800 text-white overflow-hidden hover:shadow-glow-blue transition-all duration-500"
          >
            {/* Pattern overlay */}
            <div className="absolute inset-0 bg-grid-dark opacity-20 pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />

            <div className="relative flex flex-col h-full min-h-[340px]">
              <div className="flex items-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-100">
                  Réponse rapide
                </span>
              </div>

              <h3 className="font-display font-bold text-3xl lg:text-5xl leading-tight mb-6 max-w-xl">
                Contactez-nous directement sur WhatsApp.
              </h3>

              <p className="text-electric-50 text-base lg:text-lg leading-relaxed max-w-lg mb-auto">
                Le canal le plus rapide pour obtenir un devis, vérifier une
                disponibilité ou échanger sur un besoin technique spécifique.
              </p>

              <div className="flex items-center justify-between mt-10 pt-8 border-t border-white/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <MessageCircle
                      className="w-6 h-6 text-electric-600"
                      strokeWidth={2.5}
                      fill="currentColor"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-mono tracking-[0.15em] uppercase text-electric-100">
                      WhatsApp
                    </p>
                    <p className="font-display font-bold text-xl lg:text-2xl">
                      {COMPANY.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-8 h-8 text-white transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={2}
                />
              </div>
            </div>
          </motion.a>

          {/* Right column — stacked cards */}
          <div className="lg:col-span-5 grid gap-5 lg:gap-6">
            {/* Phone card */}
            <motion.a
              href={PHONE_URL}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative p-7 lg:p-8 rounded-3xl bg-carbon-950 text-white overflow-hidden hover:shadow-premium transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-electric-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center group-hover:bg-electric-500 transition-colors duration-500">
                    <Phone className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>
                  <ArrowUpRight
                    className="w-5 h-5 text-steel-400 group-hover:text-white transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </div>
                <p className="font-mono text-xs tracking-[0.15em] uppercase text-electric-300 mb-2">
                  Appel direct
                </p>
                <p className="font-display font-bold text-2xl mb-1">
                  {COMPANY.phone}
                </p>
                <p className="text-sm text-steel-400">
                  Lundi – Samedi · 08:00 — 18:00
                </p>
              </div>
            </motion.a>

            {/* Location card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative p-7 lg:p-8 rounded-3xl bg-white border border-steel-100 hover:border-electric-300 transition-all duration-500 hover:shadow-premium overflow-hidden"
            >
              {/* Stylized map background */}
              <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <svg viewBox="0 0 400 300" className="w-full h-full">
                  <path
                    d="M 0 100 Q 100 80, 200 100 T 400 100 M 0 150 Q 100 130, 200 150 T 400 150 M 0 200 Q 100 180, 200 200 T 400 200"
                    stroke="#0066FF"
                    strokeWidth="1"
                    fill="none"
                  />
                  <circle cx="250" cy="150" r="40" stroke="#0066FF" strokeWidth="1" fill="none" />
                  <circle cx="250" cy="150" r="80" stroke="#0066FF" strokeWidth="0.5" fill="none" />
                </svg>
              </div>

              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-electric-50 flex items-center justify-center group-hover:bg-electric-500 transition-colors duration-500">
                    <MapPin className="w-5 h-5 text-electric-600 group-hover:text-white transition-colors duration-500" strokeWidth={2.5} />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-400">
                    Sousse · TN
                  </span>
                </div>
                <p className="font-mono text-xs tracking-[0.15em] uppercase text-electric-600 mb-2">
                  Notre adresse
                </p>
                <p className="font-display font-semibold text-lg text-carbon-900 leading-tight mb-1">
                  {COMPANY.address.street}
                </p>
                <p className="text-sm text-steel-600">
                  {COMPANY.address.city} {COMPANY.address.postal}, {COMPANY.address.country}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Info strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 p-6 lg:p-8 rounded-3xl bg-white border border-steel-100 grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center">
              <Clock className="w-5 h-5 text-electric-600" strokeWidth={2} />
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase text-steel-500 mb-1">
                Horaires
              </p>
              <p className="font-display font-semibold text-carbon-900">
                {COMPANY.hours}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center">
              <Mail className="w-5 h-5 text-electric-600" strokeWidth={2} />
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase text-carbon-900 mb-1">
                Email
              </p>
              <a href={`mailto:${COMPANY.email}`} className="font-display font-semibold text-carbon-900 hover:text-electric-700 transition-colors">
                {COMPANY.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-electric-600" strokeWidth={2} />
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase text-steel-500 mb-1">
                Demande de devis
              </p>
              <p className="font-display font-semibold text-carbon-900">
                Par WhatsApp ou téléphone
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-electric-50 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-electric-600" strokeWidth={2} />
            </div>
            <div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase text-steel-500 mb-1">
                Clientèle
              </p>
              <p className="font-display font-semibold text-carbon-900">
                Professionnels & projets
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
