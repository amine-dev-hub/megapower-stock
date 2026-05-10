'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  ArrowUpRight,
} from 'lucide-react';
import { WHATSAPP_URL } from '@/lib/constants';

const CATEGORIES = [
  {
    image: '/assets/electrical-building.png',
    title: 'Matériel électrique bâtiment',
    desc: 'Prises, interrupteurs, boîtiers, appareillage modulaire et accessoires pour installations résidentielles et tertiaires.',
    number: '01',
    span: 'lg:col-span-4',
  },
  {
    image: '/assets/circuit-board.png',
    title: 'Tableaux & composants',
    desc: 'Disjoncteurs, différentiels, contacteurs, coffrets et armoires électriques pour la protection et la distribution.',
    number: '02',
    span: 'lg:col-span-4',
  },
  {
    image: '/assets/cabling.png',
    title: 'Câblage & accessoires',
    desc: 'Câbles cuivre, goulottes, chemins de câbles, gaines techniques et connectiques normalisées.',
    number: '03',
    span: 'lg:col-span-4',
  },
  {
    image: '/assets/surveillance.png',
    title: 'Vidéosurveillance',
    desc: 'Caméras IP et analogiques, NVR/DVR, supports métalliques et boîtes de jonction étanches pour systèmes CCTV professionnels.',
    number: '04',
    span: 'lg:col-span-6',
    featured: true,
  },
  {
    image: '/assets/interphone.png',
    title: 'Interphonie & contrôle d\'accès',
    desc: 'Portiers vidéo, platines de rue, badges, serrures électriques et systèmes d\'accès sécurisés.',
    number: '05',
    span: 'lg:col-span-6',
  },
  {
    image: '/assets/detection.png',
    title: 'Détection & sécurité',
    desc: 'Centrales d\'alarme, détecteurs incendie, sirènes, extincteurs et équipements de sécurité électronique.',
    number: '06',
    span: 'lg:col-span-4',
  },
  {
    image: '/assets/automation.png',
    title: 'Automatismes & équipements',
    desc: 'Motorisations, automatismes de portail, équipements techniques et accessoires complémentaires.',
    number: '07',
    span: 'lg:col-span-4',
  },
  {
    image: '/assets/solutions-project.png',
    title: 'Solutions projet',
    desc: 'Offres dédiées aux chantiers, projets de construction et installations de grande ampleur.',
    number: '08',
    span: 'lg:col-span-4',
  },
];

export default function Products() {
  return (
    <section
      id="produits"
      className="relative py-24 lg:py-36 bg-carbon-950 noise overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-carbon-900 via-carbon-950 to-carbon-950" />
      <div className="absolute inset-0 bg-grid-dark mask-radial opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-electric-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full bg-electric-500/10 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-electric-400" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-300">
              Nos univers · 02
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-display-md text-white leading-tight mb-6"
          >
            Un catalogue complet pour
            <span className="block text-gradient-electric">
              tous vos projets techniques.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-steel-300 leading-relaxed"
          >
            Du matériel électrique bâtiment aux systèmes de sécurité électronique les
            plus avancés, nous couvrons l'ensemble des besoins des professionnels.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6">
          {CATEGORIES.map(({ image, title, desc, number, span, featured }, i) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative ${span}`}
            >
              <div
                className={`relative h-full rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-1 flex flex-col ${
                  featured
                    ? 'bg-gradient-to-br from-electric-600 to-electric-800 text-white border border-electric-400/50 shadow-glow-blue'
                    : 'bg-carbon-900 border border-white/10 hover:border-electric-400/40 backdrop-blur-sm'
                }`}
              >
                {/* Animated spotlight on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-electric-500/10 via-transparent to-transparent" />
                </div>

                {/* Number badge */}
                <div
                  className={`absolute top-6 right-6 font-mono text-xs tracking-[0.15em] z-10 ${
                    featured ? 'text-electric-100' : 'text-steel-500'
                  }`}
                >
                  / {number}
                </div>

                {/* Image - Full width at top */}
                <div className="relative w-full h-56 flex-shrink-0">
                  <div
                    className={`relative w-full h-full overflow-hidden ${
                      featured
                        ? 'bg-white/15 backdrop-blur-sm'
                        : 'bg-carbon-800'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Content - Bottom section */}
                <div className="p-7 lg:p-8 flex-grow flex flex-col">
                  <h3
                    className={`font-display font-semibold text-xl lg:text-2xl leading-tight mb-3 ${
                      featured ? 'text-white' : 'text-white'
                    }`}
                  >
                    {title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      featured ? 'text-electric-50' : 'text-steel-400'
                    }`}
                  >
                    {desc}
                  </p>

                  {/* CTA */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors mt-auto ${
                      featured
                        ? 'text-white hover:text-electric-100'
                        : 'text-electric-300 hover:text-electric-200'
                    }`}
                  >
                    Demander un devis
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={2.5}
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <p className="text-sm text-steel-400">
            Un produit en particulier ?{' '}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric-300 hover:text-electric-200 underline underline-offset-4 decoration-electric-500/50 hover:decoration-electric-400 transition-colors"
            >
              Demandez-nous directement sur WhatsApp
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
