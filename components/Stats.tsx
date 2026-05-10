'use client';

import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Package2, Award, Clock, Users } from 'lucide-react';

type Stat = {
  Icon: typeof Package2;
  value: number;
  suffix: string;
  label: string;
  sub: string;
};

const STATS: Stat[] = [
  {
    Icon: Package2,
    value: 1000,
    suffix: '+',
    label: 'Références',
    sub: 'disponibles en stock pour vos projets techniques.',
  },
  {
    Icon: Award,
    value: 6,
    suffix: '+',
    label: 'Marques',
    sub: 'internationales reconnues et référencées.',
  },
  {
    Icon: Clock,
    value: 24,
    suffix: 'h',
    label: 'Réactivité',
    sub: 'pour traiter vos demandes de devis.',
  },
  {
    Icon: Users,
    value: 100,
    suffix: '%',
    label: 'B2B',
    sub: 'orienté professionnels, installateurs et revendeurs.',
  },
];

function Counter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (value) => Math.round(value).toString());
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      const controls = animate(motionValue, target, {
        duration: 2,
        ease: [0.22, 1, 0.36, 1],
      });
      return controls.stop;
    }
  }, [isInView, motionValue, target]);

  useEffect(() => {
    return rounded.on('change', (latest) => {
      if (ref.current) ref.current.textContent = latest;
    });
  }, [rounded]);

  return <span ref={ref}>0</span>;
}

export default function Stats() {
  return (
    <section className="relative py-24 lg:py-32 bg-carbon-950 overflow-hidden noise">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-electric-900/60 via-carbon-950 to-carbon-950" />
      <div className="absolute inset-0 bg-grid-dark mask-radial opacity-50 pointer-events-none" />

      {/* Animated electric lines */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <motion.path
          d="M 0 300 Q 300 100, 600 300 T 1200 300"
          stroke="url(#statGradient)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.5, ease: 'easeInOut' }}
        />
        <defs>
          <linearGradient id="statGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#0066FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#4D94FF" />
            <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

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
            <div className="h-px w-12 bg-electric-400" />
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-electric-300">
              Chiffres clés · 05
            </span>
            <div className="h-px w-12 bg-electric-400" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-display-md text-white leading-tight"
          >
            Une distribution pensée pour
            <span className="block text-gradient-electric">les professionnels exigeants.</span>
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {STATS.map(({ Icon, value, suffix, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative"
            >
              <div className="relative h-full p-6 lg:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-sm hover:border-electric-400/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                {/* Spotlight on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-electric-500 to-electric-700 flex items-center justify-center mb-6 shadow-glow-blue-sm">
                    <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                  </div>

                  {/* Value */}
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className="font-display font-bold text-5xl lg:text-6xl text-white leading-none tracking-tight">
                      <Counter target={value} />
                    </span>
                    <span className="font-display font-bold text-3xl lg:text-4xl text-electric-400">
                      {suffix}
                    </span>
                  </div>

                  {/* Label */}
                  <p className="font-display font-semibold text-lg text-white mb-2">
                    {label}
                  </p>
                  <p className="text-sm text-steel-400 leading-relaxed">{sub}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 text-center text-xs text-steel-500 font-mono tracking-wider"
        >
          — Valeurs indicatives reflétant notre engagement envers les professionnels.
        </motion.p>
      </div>
    </section>
  );
}
