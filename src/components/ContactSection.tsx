import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  Send,
} from 'lucide-react';
import { GithubIcon, InstagramIcon, LinkedinIcon } from './BrandIcons';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import {
  EditorialButton,
  EditorialCard,
  SectionHeader,
  useMotionPreset,
} from './EditorialUI';

export function ContactSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'contact');
  const motionPreset = useMotionPreset();
  const { personal, contact } = config;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'error' | 'success';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus({
        type: 'error',
        text: `Could not copy automatically. You can reach me at ${personal.email}.`,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus({
        type: 'error',
        text: 'Please share a brief message (at least 10 characters).',
      });
      return;
    }

    // Honest email-client fallback (no fake backend submission)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Hi ${personal.name},\n\n${trimmedMessage}\n\nBest,\n${trimmedName} (${trimmedEmail})`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: `Your default email client has been opened with your message to ${personal.email}.`,
    });
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '07 · Say Hello'}
          heading={meta?.heading ?? "Let's"}
          accentWord={meta?.accentWord ?? 'Connect'}
          description={meta?.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration }}
            className="lg:col-span-5 space-y-6"
          >
            <EditorialCard className="p-6 sm:p-7 space-y-5">
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {contact.headingNote}
              </p>

              {/* Email Block */}
              <div
                className="p-4 rounded-2xl flex items-center justify-between gap-3"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="min-w-0">
                  <span
                    className="text-[11px] uppercase tracking-[0.18em] block"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Direct Email
                  </span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-medium truncate block hover:underline"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {personal.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              {/* Social Links */}
              <div className="space-y-2.5">
                <span
                  className="text-[11px] uppercase tracking-[0.18em] block"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Social Channels
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <LinkedinIcon size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <GithubIcon size={14} />
                    <span>GitHub</span>
                  </a>
                  {personal.socials.instagram && (
                    <a
                      href={personal.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-opacity hover:opacity-80"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <InstagramIcon size={14} />
                      <span>Instagram</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Resume Download */}
              <div className="pt-2">
                {personal.resumeUrl && !personal.isResumePlaceholder ? (
                  <a
                    href={personal.resumeUrl}
                    download
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--bg-accent-soft)',
                      color: 'var(--text-primary)',
                      borderRadius: 'var(--radius-button)',
                    }}
                  >
                    <Download size={16} />
                    <span>Download Resume (PDF)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setStatus({
                        type: 'error',
                        text: 'Resume PDF is not uploaded yet. Add your file to public/resume.pdf and update resumeUrl in src/config/portfolio.ts.',
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-opacity hover:opacity-85 cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-accent-soft)',
                      color: 'var(--text-primary)',
                      borderRadius: 'var(--radius-button)',
                    }}
                  >
                    <Download size={16} />
                    <span>Download Resume</span>
                  </button>
                )}
                <p
                  className="mt-2 text-[11px] text-center"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {contact.responseExpectation}
                </p>
              </div>
            </EditorialCard>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <EditorialCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs uppercase tracking-[0.16em] font-medium mb-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs uppercase tracking-[0.16em] font-medium mb-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-primary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs uppercase tracking-[0.16em] font-medium mb-2"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project, idea, or opportunity..."
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-colors resize-y"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-strong)',
                    }}
                  />
                </div>

                {/* Validation / Feedback Banner */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl flex items-start gap-2.5 text-xs leading-relaxed"
                    style={{
                      backgroundColor:
                        status.type === 'success'
                          ? 'var(--bg-lavender-soft)'
                          : 'var(--bg-accent-soft)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {status.type === 'success' ? (
                      <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={16} className="shrink-0 mt-0.5" />
                    )}
                    <span>{status.text}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <EditorialButton type="submit" variant="primary">
                    <Send size={15} />
                    <span>Compose Email</span>
                  </EditorialButton>

                  <a
                    href={`mailto:${personal.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Mail size={14} />
                    <span>Or open mail app directly</span>
                  </a>
                </div>

                <p
                  className="text-[11px] leading-relaxed pt-2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {contact.formNote}
                </p>
              </form>
            </EditorialCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
