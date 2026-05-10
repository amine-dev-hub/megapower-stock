'use client';

import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Users,
  Headphones,
  Rocket,
  Layers,
  GraduationCap,
} from 'lucide-react';

const REASONS = [
  {
    Icon: BadgeCheck,
    title: 'Produits fiables et sélectionnés',
    desc: 'Nous travaillons uniquement avec des marques reconnues pour leur qualité technique et leur durabilité sur chantier.',
  },
  {
    Icon: Users,
    title: 'Solutions pour professionnels',
    desc: 'Notre catalogue est pensé pour les installateurs, revendeurs, intégrateurs et bureaux d\'études.',
  },
  {
    Icon: Headphones,
    title: 'Accompagnement commercial',
    desc: 'Un interlocuteur technique dédié pour vous conseiller sur les choix produits et les configurations adaptées.',
  },
  {
    Icon: Rocket,
    title: 'Réactivité et disponibilité',
    desc: 'Nos stocks permettent une réponse rapide à vos demandes, même dans l\'urgence d\'un chantier.',
  },
  {
    Icon: Layers,
    title: 'Large choix d\'équipements',
    desc: 'Du composant unitaire à la solution complète, notre catalogue couvre l\'essentiel des besoins techniques.',
  },
  {
    Icon: GraduationCap,
    title: 'Expertise en distribution',
    desc: 'Une connaissance approfondie du marché tunisien de l\'électricité et de la sécurité électronique.',
  },
];

export default function WhyUs() {
  return (
    <section id="pourquoi" className="relative py-24 lg:py-36 bg-white overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-to-b from-steel-50 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-grid mask-radial opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header — editorial style */}
        <div className="grid lg:grid-cols-12 gap-10 mb-16 lg:mb-20 items-end">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-12 bg-electric-500" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-600">
                Pourquoi nous choisir · 04
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-bold text-display-md text-carbon-900 leading-tight"
            >
              Six raisons de travailler
              <span className="block text-gradient-electric">avec Mega Power Stock.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="text-lg text-steel-600 leading-relaxed">
              Notre approche : un service technique proche du terrain, une sélection
              produit rigoureuse et une disponibilité réelle.
            </p>
          </motion.div>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {REASONS.map(({ Icon, title, desc }, i) => (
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
              className="group relative"
            >
              <div className="relative h-full p-7 lg:p-8 rounded-3xl bg-gradient-to-br from-white to-steel-50 border border-steel-100 hover:border-electric-300 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                {/* Corner electric decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-electric-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Number */}
                <div className="flex items-start justify-between mb-6">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-2xl bg-carbon-900 flex items-center justify-center group-hover:bg-electric-600 transition-colors duration-500">
                      <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                    {/* Spark dot */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-electric-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse" />
                  </div>
                  <span className="font-display font-bold text-5xl text-steel-100 group-hover:text-electric-200 transition-colors duration-500 leading-none">
                    0{i + 1}
                  </span>
                </div>

                {/* Title & desc */}
                <h3 className="font-display font-semibold text-lg lg:text-xl text-carbon-900 mb-3 leading-tight">
                  {title}
                </h3>
                <p className="text-sm text-steel-600 leading-relaxed">{desc}</p>

                {/* Bottom line animation */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-electric-500 to-transparent origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
