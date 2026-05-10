'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const BRANDS = [
  {
    name: 'UNV',
    logos: ['/assets/brands/unv-logo.png', '/assets/brands/imou-logo.png'],
    subtitle: 'Vidéosurveillance',
    desc: 'Solutions IP de sécurité vidéo pour la surveillance professionnelle.',
  },
  {
    name: 'CHINT',
    logos: ['/assets/brands/chint-logo.png'],
    subtitle: 'Électrotechnique',
    desc: 'Appareillage, protection et distribution électrique basse tension.',
  },
 
  {
    name: 'COMELIT',
    logos: ['/assets/brands/comelit-logo.png', '/assets/brands/ajax.png'],
    subtitle: 'Interphonie',
    desc: 'Portiers vidéo, contrôle d\'accès et solutions résidentielles.',
  },
  {
    name: 'TTI',
    logos: ['/assets/brands/tti-logo.png'],
    subtitle: 'Équipements techniques',
    desc: 'Accessoires et équipements électrotechniques professionnels.',
  },
  {
    name: 'SOMEF',
    logos: ['/assets/brands/somef-logo.png'],
    subtitle: 'Solutions bâtiment',
    desc: 'Matériel et solutions techniques pour le bâtiment.',
  },
];

export default function Brands() {
  return (
    <section id="marques" className="relative py-24 lg:py-36 bg-steel-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-gradient-radial from-electric-100/40 to-transparent pointer-events-none" />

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
              Marques distribuées · 03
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
            Des partenaires <span className="text-gradient-electric">reconnus</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-steel-600 leading-relaxed"
          >
            Nous distribuons une sélection exigeante de marques internationales réputées
            pour leur qualité, leur fiabilité et leur innovation.
          </motion.p>
        </div>

        {/* Brands grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {BRANDS.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              <div className="relative h-full p-6 lg:p-8 rounded-3xl bg-white border border-steel-100 hover:border-electric-300 transition-all duration-500 hover:-translate-y-1 hover:shadow-premium overflow-hidden">
                {/* Hover gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Top accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-electric-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Brand logo */}
                <div className="relative">
                  <div className="flex items-center justify-between mb-5 gap-3">
                    <div className="flex items-center gap-2 lg:gap-3 flex-wrap">
                      {brand.logos.map((logo, logoIndex) => (
                        <div key={logoIndex} className="relative w-24 h-10 lg:w-32 lg:h-14">
                          <Image
                            src={logo}
                            alt={`${brand.name} logo ${logoIndex + 1}`}
                            fill
                            className="object-contain group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel-400 flex-shrink-0">
                      0{i + 1}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-steel-200 group-hover:bg-electric-300 transition-colors duration-500 mb-4" />

                  {/* Subtitle */}
                  <p className="font-mono text-xs tracking-[0.15em] uppercase text-electric-600 mb-3">
                    — {brand.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-steel-600 leading-relaxed">
                    {brand.desc}
                  </p>
                </div>

                {/* Corner electric spark */}
                <div className="absolute bottom-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-1.5 h-1.5 rounded-full bg-electric-500 animate-pulse" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-steel-500">
            Et d'autres partenaires techniques sélectionnés pour leur excellence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
