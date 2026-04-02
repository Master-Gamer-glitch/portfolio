'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroCanvasAnimation from './HeroCanvasAnimation';
import LiquidGlassShader from './LiquidGlassShader';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const subtitleOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full"
      style={{ height: '400vh' }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {/* WebGL shader background */}
        <LiquidGlassShader />

        {/* Canvas animation layer */}
        <HeroCanvasAnimation />

        {/* Text overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4">
          <motion.div
            style={{ y: titleY, opacity: titleOpacity }}
            className="text-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm md:text-base tracking-[0.3em] uppercase text-accent-teal mb-4 font-light"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Premium Coffee Experience
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight gradient-text leading-[0.9]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Liquid
              <br />
              <span className="gradient-text-teal">Glass</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-text-secondary text-base md:text-lg mt-6 max-w-md mx-auto font-light leading-relaxed"
            >
              Where artisan coffee meets futuristic design.
              <br />
              A sensory experience beyond taste.
            </motion.p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            style={{ opacity: scrollIndicatorOpacity }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-text-tertiary text-xs tracking-[0.2em] uppercase">
                Scroll to explore
              </span>
              <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
                <motion.div
                  animate={{ y: [0, 12, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1 h-2 rounded-full bg-white/40"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
      </div>
    </section>
  );
}
