import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import { useMotionPreset } from './EditorialUI';

export function HeroSection() {
  const { config, design } = usePortfolio();
  const motionPreset = useMotionPreset();
  const { personal } = config;

  const roles = personal.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0] ?? '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!roles.length) return;
    const currentRole = roles[roleIndex % roles.length];

    const speed = isDeleting ? 38 : 68;
    const pauseBeforeDelete = 1900;

    if (!isDeleting && displayedText === currentRole) {
      const pause = setTimeout(() => setIsDeleting(true), pauseBeforeDelete);
      return () => clearTimeout(pause);
    }

    if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentRole.slice(0, prev.length - 1)
          : currentRole.slice(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden bg-editorial-dots"
    >
      {/* Subtle Ambient Soft Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-45"
        style={{ backgroundColor: 'var(--bg-accent-soft)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 w-80 h-80 rounded-full blur-3xl opacity-40"
        style={{ backgroundColor: 'var(--bg-lavender-soft)' }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: motionPreset.initialY }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: motionPreset.duration, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Availability Pill */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wide"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Sparkles size={13} style={{ color: 'var(--accent-secondary)' }} />
            <span>{personal.availabilityBadge}</span>
          </div>

          {/* Name & Editorial Display Headline */}
          <div className="space-y-3">
            <p
              className="text-sm uppercase tracking-[0.22em] font-medium"
              style={{ color: 'var(--accent-secondary)' }}
            >
              {personal.title}
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.1rem] font-medium tracking-tight leading-[1.06]"
              style={{ color: 'var(--text-primary)' }}
            >
              Hello, I&apos;m{' '}
              <span
                className="italic font-normal"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {personal.name}
              </span>
              .
            </h1>
          </div>

          {/* Typing / Animated Role Line */}
          <div
            className="flex items-center gap-2 text-base sm:text-lg font-medium min-h-7"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="font-display italic text-xl" style={{ color: 'var(--accent-secondary)' }}>
              Currently crafting as
            </span>
            <span
              className="px-3 py-0.5 rounded-full text-sm"
              style={{
                backgroundColor: 'var(--bg-accent-soft)',
                color: 'var(--text-primary)',
              }}
            >
              {displayedText}
              <span className="inline-block w-0.5 h-4 ml-1 align-middle animate-pulse bg-current" />
            </span>
          </div>

          {/* Short Bio */}
          <p
            className="text-base sm:text-lg leading-relaxed max-w-xl"
            style={{ color: 'var(--text-secondary)' }}
          >
            {personal.shortBio}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--accent-strong)',
                color: 'var(--bg-primary)',
                borderRadius: 'var(--radius-button)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              <span>Explore My Work</span>
              <ArrowDownRight size={16} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 hover:opacity-85 active:scale-[0.98]"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-button)',
              }}
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Subtle Location & Quick Social Meta */}
          <div
            className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>{personal.location}</span>
            <span>·</span>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              GitHub
            </a>
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
            {personal.socials.instagram && (
              <a
                href={personal.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
              >
                Instagram
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Editorial Portrait Arch Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: motionPreset.duration + 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
            {/* Floating Decorative Pill Top Left */}
            <motion.div
              animate={
                motionPreset.floatEnabled
                  ? { y: [0, -8, 0] }
                  : undefined
              }
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-4 -left-6 z-20 items-center gap-2 px-4 py-2 rounded-full text-xs font-medium shadow-sm"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-primary)' }}
              />
              <span className="font-display italic text-sm">Editorial &amp; Tech</span>
            </motion.div>

            {/* Arch Frame */}
            <div
              className="relative aspect-[4/5] w-full overflow-hidden p-3"
              style={{
                borderRadius: '180px 180px var(--radius-card) var(--radius-card)',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-strong)',
                boxShadow: 'var(--shadow-soft)',
              }}
            >
              {personal.profileImageUrl ? (
                <img
                  src={personal.profileImageUrl}
                  alt={`${personal.name} portrait`}
                  className="w-full h-full object-cover"
                  style={{
                    borderRadius: '168px 168px calc(var(--radius-card) - 6px) calc(var(--radius-card) - 6px)',
                  }}
                />
              ) : (
                /* Realistic Editorial Portrait Placeholder */
                <div
                  className="w-full h-full flex flex-col items-center justify-between p-8 text-center relative overflow-hidden"
                  style={{
                    borderRadius: '168px 168px calc(var(--radius-card) - 6px) calc(var(--radius-card) - 6px)',
                    background:
                      design.mode === 'dark'
                        ? 'linear-gradient(160deg, rgba(244,199,213,0.14) 0%, rgba(232,223,245,0.12) 100%)'
                        : 'linear-gradient(160deg, var(--bg-elevated) 0%, var(--bg-lavender-soft) 100%)',
                  }}
                >
                  <span
                    className="text-[11px] uppercase tracking-[0.25em] font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Portrait Placeholder
                  </span>

                  {/* Minimalist Editorial Silhouette / Monogram Emblem */}
                  <div className="relative flex flex-col items-center justify-center my-auto">
                    <div
                      className="w-28 h-28 rounded-full flex items-center justify-center font-display italic text-4xl font-medium"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                        boxShadow: 'var(--shadow-card)',
                      }}
                    >
                      {personal.monogram}
                    </div>
                    <p
                      className="mt-5 font-display italic text-lg"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {personal.name}
                    </p>
                    <p
                      className="mt-1 text-xs max-w-[210px] leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      Add your portrait URL in{' '}
                      <code className="text-[11px]">portfolio.ts</code>
                    </p>
                  </div>

                  <div
                    className="w-12 h-px"
                    style={{ backgroundColor: 'var(--accent-secondary)' }}
                  />
                </div>
              )}
            </div>

            {/* Floating Aesthetic Card Bottom Right */}
            <motion.div
              animate={
                motionPreset.floatEnabled
                  ? { y: [0, 7, 0] }
                  : undefined
              }
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-5 -right-5 z-20 px-4 py-3 rounded-2xl"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <p
                className="text-[10px] uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Design Philosophy
              </p>
              <p
                className="font-display italic text-sm mt-0.5"
                style={{ color: 'var(--text-primary)' }}
              >
                Soft · Intentional · Modern
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
