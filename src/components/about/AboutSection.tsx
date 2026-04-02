'use client';

import { motion } from 'framer-motion';
import GlassCard from '../ui/GlassCard';
import SectionHeader from '../ui/SectionHeader';

export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <div>
            <SectionHeader
              label="Our Story"
              title="Crafted at the Intersection"
              subtitle="Where the ancient art of coffee meets the precision of modern science. We believe every cup should be an experience that transcends the ordinary."
              align="left"
            />

            <div className="mt-10 space-y-6">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-text-secondary font-light leading-relaxed text-sm md:text-base"
              >
                Founded in 2019, Liquid Glass started as a quest to understand coffee at a molecular level. 
                Our team of food scientists, master roasters, and design thinkers work together to create 
                blends that push the boundaries of what coffee can be.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-text-secondary font-light leading-relaxed text-sm md:text-base"
              >
                Every bean is selected through a rigorous 12-point quality assessment. Every roast is 
                monitored by AI systems that learn and adapt. Every package is sealed with military-grade 
                freshness technology.
              </motion.p>
            </div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-8 mt-10"
            >
              {[
                { value: '8M+', label: 'Cups Served' },
                { value: '4.9', label: 'Rating' },
                { value: '23', label: 'Countries' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold gradient-text-teal" style={{ fontFamily: 'var(--font-display)' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-tertiary tracking-wider uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlassCard hover={false} className="aspect-square">
              <div className="relative w-full h-full p-8 flex items-center justify-center overflow-hidden">
                {/* Abstract art visualization */}
                <div className="relative w-full h-full">
                  {/* Concentric circles */}
                  {[1, 0.8, 0.6, 0.4, 0.2].map((scale, i) => (
                    <motion.div
                      key={i}
                      animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
                      transition={{ duration: 30 + i * 10, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div
                        className="rounded-full"
                        style={{
                          width: `${scale * 100}%`,
                          height: `${scale * 100}%`,
                          border: `1px solid rgba(79, 156, 143, ${0.15 + i * 0.06})`,
                          boxShadow: `0 0 ${10 + i * 5}px rgba(79, 156, 143, ${0.03 + i * 0.02}), inset 0 0 ${10 + i * 5}px rgba(79, 156, 143, ${0.01 + i * 0.01})`,
                        }}
                      />
                    </motion.div>
                  ))}

                  {/* Background radial glow */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(79,156,143,0.06) 0%, transparent 60%)',
                    }}
                  />

                  {/* Center glow */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.4, 0.8, 0.4],
                      }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      className="w-24 h-24 rounded-full"
                      style={{
                        background: 'radial-gradient(circle, rgba(79,156,143,0.5) 0%, rgba(79,156,143,0.15) 40%, transparent 70%)',
                        boxShadow: '0 0 60px rgba(79,156,143,0.25), 0 0 120px rgba(79,156,143,0.1)',
                      }}
                    />
                  </div>

                  {/* Floating dots */}
                  {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * Math.PI * 2;
                    const radius = 25 + (i % 4) * 10;
                    return (
                      <motion.div
                        key={i}
                        animate={{
                          x: [0, Math.cos(angle) * 8, 0],
                          y: [0, Math.sin(angle) * 8, 0],
                          opacity: [0.4, 0.9, 0.4],
                        }}
                        transition={{
                          duration: 3 + i * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.25,
                        }}
                        className="absolute w-2 h-2 rounded-full bg-accent-teal"
                        style={{
                          left: `${50 + Math.cos(angle) * radius}%`,
                          top: `${50 + Math.sin(angle) * radius}%`,
                          boxShadow: '0 0 12px rgba(79,156,143,0.6), 0 0 24px rgba(79,156,143,0.3)',
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
