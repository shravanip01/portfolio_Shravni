import { useEffect, useState } from 'react';
import { Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';

export function Navbar() {
  const {
    config,
    design,
    sections,
    toggleMode,
    setCustomizerOpen,
  } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navSections = sections.filter((s) => {
    if (!s.visible || s.id === 'hero') return false;
    if (s.id === 'experience' && config.experienceAndAchievements.length === 0) {
      return false;
    }
    return true;
  });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--bg-primary) 86%, transparent)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--border-subtle)'
          : '1px solid transparent',
      }}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-6xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-4"
      >
        {/* Brand Monogram & Name */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 group focus-visible:outline-none"
        >
          <span
            className="w-9 h-9 rounded-full flex items-center justify-center font-display text-sm italic font-semibold transition-transform duration-300 group-hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-accent-soft)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {config.personal.monogram}
          </span>
          <span
            className="font-display text-lg tracking-tight font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            {config.personal.brandName}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-7">
          {navSections.map((sec) => (
            <li key={sec.id}>
              <a
                href={`#${sec.id}`}
                className="text-sm font-medium transition-colors duration-200 hover:opacity-70"
                style={{ color: 'var(--text-secondary)' }}
              >
                {sec.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={`Switch to ${design.mode === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${design.mode === 'light' ? 'dark' : 'light'} mode`}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {design.mode === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setCustomizerOpen(true)}
            aria-label="Open Theme & Portfolio Customizer"
            className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full text-xs font-medium transition-all duration-200 hover:scale-[1.03] cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent-soft)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Customize</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-b"
            style={{
              backgroundColor: 'var(--bg-primary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <ul className="px-6 py-5 flex flex-col gap-3">
              {navSections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    onClick={handleNavClick}
                    className="block py-2 text-base font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {sec.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
