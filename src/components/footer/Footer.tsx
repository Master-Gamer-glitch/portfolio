'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const footerLinks = {
  products: [
    { label: 'Ethereal Blend', href: '#' },
    { label: 'Obsidian Reserve', href: '#' },
    { label: 'Aurora Origin', href: '#' },
    { label: 'Nebula Espresso', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Sustainability', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  support: [
    { label: 'Contact', href: '#' },
    { label: 'FAQ', href: '#' },
    { label: 'Shipping', href: '#' },
    { label: 'Returns', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-teal/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-teal to-accent-teal/60 flex items-center justify-center">
                <span className="text-white text-sm font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                  L
                </span>
              </div>
              <span className="text-white/90 text-sm font-medium tracking-wider" style={{ fontFamily: 'var(--font-display)' }}>
                LIQUID GLASS
              </span>
            </Link>
            <p className="text-text-secondary text-sm font-light leading-relaxed max-w-xs">
              Premium coffee reimagined for the modern connoisseur. Where science meets artistry in every cup.
            </p>

            {/* Social links */}
            <div className="flex gap-3 mt-6">
              {['X', 'IG', 'LI'].map(social => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center
                    text-white/50 text-[10px] font-medium tracking-wider
                    hover:bg-white/[0.08] hover:border-white/[0.15] hover:text-white/80
                    transition-all duration-300"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-white/40 font-medium mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-white transition-colors duration-300 font-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-tertiary font-light">
            © 2024 Liquid Glass Coffee. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map(item => (
              <Link
                key={item}
                href="#"
                className="text-xs text-text-tertiary hover:text-text-secondary transition-colors duration-300 font-light"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
