'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

interface Feature {
  icon: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

const features: Feature[] = [
  {
    icon: '🌡️',
    title: 'Precision Roasting',
    description: 'AI-monitored temperature curves ensure every batch reaches its optimal roast profile with ±0.5°C accuracy.',
    stat: '0.5°C',
    statLabel: 'Precision',
  },
  {
    icon: '🌍',
    title: 'Direct Trade Origins',
    description: 'We source from 23 farms across 8 countries, paying 40% above fair trade prices for exceptional quality.',
    stat: '23',
    statLabel: 'Partner Farms',
  },
  {
    icon: '⚡',
    title: 'Flash-Sealed Freshness',
    description: 'Nitrogen-flushed packaging within 2 hours of roasting preserves peak flavor compounds for up to 90 days.',
    stat: '2hr',
    statLabel: 'Seal Time',
  },
  {
    icon: '🧬',
    title: 'Flavor DNA Profiling',
    description: 'Each blend is mapped across 47 flavor dimensions, creating a unique sensory fingerprint for consistency.',
    stat: '47',
    statLabel: 'Dimensions',
  },
  {
    icon: '♻️',
    title: 'Carbon Negative',
    description: 'Our operations offset 200% of carbon emissions through reforestation and renewable energy initiatives.',
    stat: '-200%',
    statLabel: 'Carbon',
  },
  {
    icon: '🔬',
    title: 'Micro-lot Processing',
    description: 'Small batch processing of 15kg lots ensures meticulous quality control from cherry to cup.',
    stat: '15kg',
    statLabel: 'Batch Size',
  },
];

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <GlassCard delay={index * 0.08} className="group">
      <div className="p-6 md:p-8">
        {/* Icon + Stat row */}
        <div className="flex items-start justify-between mb-5">
          <motion.span
            className="text-3xl"
            whileHover={{ scale: 1.2, rotate: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {feature.icon}
          </motion.span>

          <div className="text-right">
            <div className="text-xl md:text-2xl font-bold gradient-text-teal" style={{ fontFamily: 'var(--font-display)' }}>
              {feature.stat}
            </div>
            <div className="text-[10px] text-text-tertiary tracking-wider uppercase">
              {feature.statLabel}
            </div>
          </div>
        </div>

        {/* Content */}
        <h3
          className="text-base md:text-lg font-semibold text-white mb-2 tracking-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {feature.title}
        </h3>
        <p className="text-sm text-text-secondary font-light leading-relaxed">
          {feature.description}
        </p>

        {/* Bottom accent line */}
        <motion.div
          className="h-px mt-6 bg-gradient-to-r from-accent-teal/30 via-accent-teal/10 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.08 + 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </GlassCard>
  );
}

export default function FeatureSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="features" ref={sectionRef} className="relative py-32 md:py-40 overflow-hidden">
      {/* Background glow orbs */}
      <motion.div
        className="absolute top-1/4 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          y: bgY,
          background: 'radial-gradient(circle, rgba(79,156,143,0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          opacity: 0.2,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          y: bgY,
          background: 'radial-gradient(circle, rgba(212,165,116,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
          opacity: 0.2,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          label="Why Choose Us"
          title="Engineered for Excellence"
          subtitle="We combine centuries-old coffee wisdom with cutting-edge technology to deliver an experience that's scientifically optimized and artfully crafted."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-16 md:mt-20">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
