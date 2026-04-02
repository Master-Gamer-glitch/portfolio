'use client';

import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';
import GlowButton from '../ui/GlowButton';

interface Product {
  id: string;
  name: string;
  origin: string;
  description: string;
  price: string;
  intensity: number;
  color: string;
  gradient: string;
}

const products: Product[] = [
  {
    id: 'ethereal-blend',
    name: 'Ethereal Blend',
    origin: 'Ethiopia · Yirgacheffe',
    description: 'Floral notes with hints of jasmine and bergamot. Light-roasted to preserve delicate aromatics.',
    price: '$24',
    intensity: 3,
    color: '#D4A574',
    gradient: 'from-amber-900/20 to-amber-700/5',
  },
  {
    id: 'obsidian-reserve',
    name: 'Obsidian Reserve',
    origin: 'Colombia · Huila',
    description: 'Deep chocolate and walnut undertones. Full-bodied with a velvety finish that lingers.',
    price: '$28',
    intensity: 5,
    color: '#8B5A2B',
    gradient: 'from-stone-900/20 to-stone-700/5',
  },
  {
    id: 'aurora-single',
    name: 'Aurora Single Origin',
    origin: 'Kenya · Nyeri',
    description: 'Bright acidity with blackcurrant and citrus. A complex cup that evolves with temperature.',
    price: '$32',
    intensity: 4,
    color: '#4F9C8F',
    gradient: 'from-teal-900/20 to-teal-700/5',
  },
  {
    id: 'nebula-espresso',
    name: 'Nebula Espresso',
    origin: 'Brazil · Cerrado',
    description: 'Caramel sweetness meets smoky depth. Engineered for the perfect shot with golden crema.',
    price: '$22',
    intensity: 4,
    color: '#67E8F9',
    gradient: 'from-cyan-900/20 to-cyan-700/5',
  },
];

function IntensityDots({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full transition-all duration-300"
          style={{
            backgroundColor: i < level ? color : 'rgba(255,255,255,0.1)',
            boxShadow: i < level ? `0 0 6px ${color}40` : 'none',
          }}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <GlassCard delay={index * 0.1} className="group h-full">
      <div className="p-6 md:p-8 flex flex-col h-full">
        {/* Product visual */}
        <div className={`relative w-full aspect-square rounded-xl mb-6 bg-gradient-to-br ${product.gradient} overflow-hidden`}>
          {/* Abstract coffee visualization */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.05, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="relative"
            >
              {/* Orbiting rings */}
              <div
                className="w-24 h-24 md:w-32 md:h-32 rounded-full border"
                style={{
                  borderColor: `${product.color}30`,
                  boxShadow: `0 0 30px ${product.color}15, inset 0 0 20px ${product.color}08`,
                }}
              />
              <div
                className="absolute inset-2 rounded-full border"
                style={{
                  borderColor: `${product.color}20`,
                }}
              />
              <div
                className="absolute inset-4 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${product.color}15 0%, transparent 70%)`,
                }}
              />
              {/* Center dot */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                style={{
                  backgroundColor: product.color,
                  boxShadow: `0 0 15px ${product.color}60`,
                }}
              />
            </motion.div>
          </div>

          {/* Glass reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] via-transparent to-black/20" />

          {/* Price tag */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/[0.08] backdrop-blur-lg border border-white/[0.1] text-xs text-white/80 font-medium">
            {product.price}
          </div>
        </div>

        {/* Product info */}
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex items-start justify-between gap-2">
            <h3
              className="text-lg md:text-xl font-semibold text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h3>
            <IntensityDots level={product.intensity} color={product.color} />
          </div>

          <p className="text-xs text-accent-teal/80 tracking-wider uppercase font-medium">
            {product.origin}
          </p>

          <p className="text-sm text-text-secondary font-light leading-relaxed flex-1">
            {product.description}
          </p>

          {/* Action */}
          <div className="flex items-center gap-3 mt-2">
            <GlowButton variant="secondary" size="sm" className="flex-1">
              Add to Cart
            </GlowButton>
            <GlowButton variant="ghost" size="sm">
              Details
            </GlowButton>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export default function ProductSection() {
  return (
    <section id="products" className="relative py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <SectionHeader
          label="Collection"
          title="Curated Blends"
          subtitle="Each origin hand-selected, each roast precisely calibrated. Our collection represents the pinnacle of coffee craftsmanship."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 md:mt-20">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mt-16"
        >
          <GlowButton variant="primary" size="lg">
            View Full Collection
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </GlowButton>
        </motion.div>
      </div>
    </section>
  );
}
