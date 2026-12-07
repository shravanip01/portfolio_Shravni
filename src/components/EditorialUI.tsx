import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';

export function useMotionPreset() {
  const { design } = usePortfolio();
  const intensity = design.animationIntensity;

  if (intensity === 'reduced') {
    return {
      initialY: 0,
      duration: 0.15,
      hoverY: 0,
      floatEnabled: false,
    };
  }
  if (intensity === 'expressive') {
    return {
      initialY: 28,
      duration: 0.7,
      hoverY: -6,
      floatEnabled: true,
    };
  }
  return {
    initialY: 16,
    duration: 0.5,
    hoverY: -3,
    floatEnabled: true,
  };
}

interface EditorialCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  interactive?: boolean;
}

export function EditorialCard({
  children,
  className = '',
  interactive = false,
  style,
  ...rest
}: EditorialCardProps) {
  const { design } = usePortfolio();
  const motionPreset = useMotionPreset();

  const cardSurfaceStyle: React.CSSProperties =
    design.cardStyle === 'glass'
      ? {
          backgroundColor: 'color-mix(in srgb, var(--bg-secondary) 72%, transparent)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }
      : design.cardStyle === 'elevated'
      ? {
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-soft)',
        }
      : {
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-strong)',
          boxShadow: 'none',
        };

  return (
    <motion.div
      whileHover={
        interactive && motionPreset.hoverY !== 0
          ? { y: motionPreset.hoverY, transition: { duration: 0.25, ease: 'easeOut' } }
          : undefined
      }
      className={`transition-colors duration-300 ${className}`}
      style={{
        borderRadius: 'var(--radius-card)',
        ...cardSurfaceStyle,
        ...style,
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  heading,
  accentWord,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const motionPreset = useMotionPreset();

  return (
    <motion.div
      initial={{ opacity: 0, y: motionPreset.initialY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: motionPreset.duration, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${
        align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'
      }`}
    >
      <span
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] mb-3"
        style={{ color: 'var(--accent-secondary)' }}
      >
        <span
          className="inline-block w-5 h-px"
          style={{ backgroundColor: 'var(--accent-secondary)' }}
        />
        {eyebrow}
      </span>

      <h2
        className="font-display text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-[1.12]"
        style={{ color: 'var(--text-primary)' }}
      >
        {heading}{' '}
        {accentWord && (
          <span
            className="italic font-normal"
            style={{ color: 'var(--accent-secondary)' }}
          >
            {accentWord}
          </span>
        )}
      </h2>

      {description && (
        <p
          className="mt-4 text-base sm:text-lg leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}

interface EditorialButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
}

export function EditorialButton({
  variant = 'primary',
  children,
  className = '',
  style,
  ...rest
}: EditorialButtonProps) {
  const { design } = usePortfolio();

  const variantStyle: React.CSSProperties =
    variant === 'primary'
      ? {
          backgroundColor: 'var(--accent-strong)',
          color: 'var(--bg-primary)',
          border: '1px solid var(--accent-strong)',
        }
      : variant === 'secondary'
      ? {
          backgroundColor: 'var(--bg-secondary)',
          color: 'var(--text-primary)',
          border: '1px solid var(--border-strong)',
        }
      : {
          backgroundColor: 'transparent',
          color: 'var(--text-primary)',
          border: '1px solid transparent',
        };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${
        design.buttonStyle === 'minimal' ? 'underline-offset-4 hover:underline' : 'hover:opacity-90'
      } ${className}`}
      style={{
        borderRadius: 'var(--radius-button)',
        ...variantStyle,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
