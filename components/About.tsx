'use client';

import { motion } from 'framer-motion';
import { Building2, HeadphonesIcon, Package, Wrench } from 'lucide-react';

const PILLARS = [
  {
    Icon: Package,
    title: 'Large stock disponible',
    desc: 'Un catalogue profond pour répondre rapidement aux besoins des professionnels du bâtiment et de la sécurité.',
  },
  {
    Icon: Wrench,
    title: 'Expertise technique',
    desc: 'Une équipe qui comprend les contraintes de chantier, d\'installation et d\'intégration.',
  },
  {
    Icon: HeadphonesIcon,
    title: 'Accompagnement sur mesure',
    desc: 'Conseil produit, orientation technique et suivi commercial dédié à chaque client professionnel.',
  },
  {
    Icon: Building2,
    title: 'Partenaire des pros',
    desc: 'Installateurs, revendeurs, intégrateurs, bureaux d\'études : nous travaillons à vos côtés.',
  },
];

export default function About() {
  return (
    <section id="apropos" className="relative py-24 lg:py-36 bg-white overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-40 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left sticky column */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:sticky lg:top-32"
            >
              {/* Section tag */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-12 bg-electric-500" />
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-600">
                  À propos · 01
                </span>
              </div>

              <h2 className="font-display font-bold text-display-md text-carbon-900 mb-6">
                Un partenaire de confiance pour les{' '}
                <span className="text-gradient-electric">professionnels</span> de
                l'électricité et de la sécurité.
              </h2>

              <p className="text-lg text-steel-600 leading-relaxed mb-6">
                Mega Power Stock est une société tunisienne spécialisée dans la
                distribution B2B de matériel électrique, de solutions de sécurité
                électronique et d'équipements techniques pour le bâtiment.
              </p>

              <p className="text-base text-steel-500 leading-relaxed">
                Basés à Sousse, nous sélectionnons rigoureusement nos produits auprès
                de marques reconnues et accompagnons installateurs, revendeurs et
                intégrateurs avec la même exigence : livrer du matériel fiable, au bon
                moment, avec le bon conseil.
              </p>

              {/* Signature line */}
              <div className="mt-10 pt-8 border-t border-steel-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center shadow-glow-blue-sm">
                    <span className="text-white font-display font-bold text-lg">
                      MP
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-semibold text-carbon-900">
                      Mega Power Stock
                    </p>
                    <p className="text-sm text-steel-500">
                      Sousse · Tunisie · Depuis notre engagement pour les pros.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right pillars grid */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
              {PILLARS.map(({ Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{
                    duration: 0.6,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group relative p-7 lg:p-8 rounded-3xl bg-white border border-steel-100 hover:border-electric-200 transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover ${
                    i % 2 === 1 ? 'sm:mt-12' : ''
                  }`}
                >
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-electric-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center shadow-glow-blue-sm group-hover:scale-105 transition-transform duration-500">
                      <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                    <div className="absolute -inset-2 bg-electric-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Content */}
                  <div className="relative">
                    <h3 className="font-display font-semibold text-xl text-carbon-900 mb-3 leading-tight">
                      {title}
                    </h3>
                    <p className="text-sm text-steel-600 leading-relaxed">{desc}</p>
                  </div>

                  {/* Corner ornament */}
                  <div className="absolute top-5 right-5 font-mono text-xs text-steel-300 tracking-wider">
                    0{i + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
