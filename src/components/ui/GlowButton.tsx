'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlowButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export default function GlowButton({
  children,
  className = '',
  onClick,
  variant = 'primary',
  size = 'md',
}: GlowButtonProps) {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };

  const variantClasses = {
    primary: `
      bg-gradient-to-r from-accent-teal/80 to-accent-teal/60
      border border-accent-teal/30
      text-white font-medium
      hover:from-accent-teal hover:to-accent-teal/80
      glow-teal
    `,
    secondary: `
      bg-white/[0.06] backdrop-blur-xl
      border border-white/[0.12]
      text-white/90 font-light
      hover:bg-white/[0.1] hover:border-white/[0.2]
    `,
    ghost: `
      bg-transparent
      border border-transparent
      text-white/70 font-light
      hover:text-white hover:bg-white/[0.04]
    `,
  };

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`
        relative overflow-hidden rounded-xl
        tracking-wide uppercase
        transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500">
        <div
          className="absolute inset-0 animate-shimmer"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)',
            backgroundSize: '200% 100%',
          }}
        />
      </div>

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
