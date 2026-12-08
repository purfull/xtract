import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

export const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 26,
};

export const VIEWPORT_EDITORIAL = {
  once: true,
  amount: 0.15 as const,
};

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = '',
  y = 16,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_EDITORIAL}
      transition={{ duration: 0.5, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface EditorialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'cobalt' | 'ink' | 'outline';
  className?: string;
}

export function EditorialButton({
  children,
  variant = 'cobalt',
  className = '',
  type = 'button',
  ...rest
}: EditorialButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium text-sm whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBFBFA] cursor-pointer select-none';

  const variants = {
    cobalt:
      'bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_14px_-2px_rgba(37,99,235,0.3)]',
    ink: 'bg-[#18181B] text-white hover:bg-[#27272A] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_4px_12px_-2px_rgba(24,24,27,0.2)]',
    outline:
      'bg-white text-[#18181B] border border-zinc-900/[0.12] hover:border-zinc-900/[0.24] hover:bg-[#F8F8F7] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_6px_-2px_rgba(0,0,0,0.04)]',
  };

  return (
    <motion.button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...(rest as HTMLMotionProps<'button'>)}
    >
      {children}
    </motion.button>
  );
}
