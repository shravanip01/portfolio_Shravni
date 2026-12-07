import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './BrandIcons';
import { usePortfolio } from '../context/ThemeContext';

export function Footer() {
  const { config } = usePortfolio();
  const { personal, footer } = config;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t py-12"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding & Closing Note */}
        <div className="text-center md:text-left space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span
              className="font-display italic text-lg font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              {personal.brandName}
            </span>
            <span style={{ color: 'var(--text-muted)' }}>·</span>
            <span
              className="text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              {personal.name}
            </span>
          </div>
          <p
            className="text-xs max-w-md"
            style={{ color: 'var(--text-muted)' }}
          >
            {footer.closingMessage}
          </p>
        </div>

        {/* Socials */}
        <div className="flex items-center gap-3">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <GithubIcon size={15} />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <LinkedinIcon size={15} />
          </a>
          {personal.socials.instagram && (
            <a
              href={personal.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <InstagramIcon size={15} />
            </a>
          )}
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <Mail size={15} />
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex items-center gap-4">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {year} {footer.copyrightOwner}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-transform hover:-translate-y-0.5 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent-soft)',
              color: 'var(--text-primary)',
            }}
          >
            <ArrowUp size={13} />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
