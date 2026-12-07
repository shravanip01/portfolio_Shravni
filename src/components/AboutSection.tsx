import { BookOpen, Quote, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';

export function AboutSection() {
  const { config, sections, design } = usePortfolio();
  const meta = sections.find((s) => s.id === 'about');
  const motionPreset = useMotionPreset();
  const { about, personal } = config;

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '01 · Editorial Note'}
          heading={meta?.heading ?? 'About'}
          accentWord={meta?.accentWord ?? 'Me'}
          description={meta?.description}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Story + Quote */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: motionPreset.duration }}
            className="lg:col-span-7 space-y-6"
          >
            <p
              className="font-display text-2xl sm:text-[1.65rem] leading-snug font-normal"
              style={{ color: 'var(--text-primary)' }}
            >
              {about.leadParagraph}
            </p>

            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {about.storyParagraph}
            </p>

            {/* Educational Background Summary Card */}
            <EditorialCard className="p-6">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-accent-soft)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <BookOpen size={18} />
                </div>
                <div>
                  <h3
                    className="font-display text-lg font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Academic &amp; Creative Focus
                  </h3>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {about.educationalSummary}
                  </p>
                </div>
              </div>
            </EditorialCard>

            {/* Strengths Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {about.strengths.map((item) => (
                <EditorialCard key={item.title} interactive className="p-5">
                  <h4
                    className="font-display text-base font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h4>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.detail}
                  </p>
                </EditorialCard>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Secondary Portrait / Illustration + Philosophy + Interests */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: motionPreset.duration, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Secondary Editorial Card */}
            <EditorialCard className="overflow-hidden p-3">
              {personal.secondaryImageUrl ? (
                <img
                  src={personal.secondaryImageUrl}
                  alt={`${personal.name} workspace`}
                  className="w-full aspect-[4/3] object-cover"
                  style={{ borderRadius: 'calc(var(--radius-card) - 6px)' }}
                />
              ) : (
                <div
                  className="w-full aspect-[4/3] p-6 flex flex-col justify-between relative overflow-hidden"
                  style={{
                    borderRadius: 'calc(var(--radius-card) - 6px)',
                    background:
                      design.mode === 'dark'
                        ? 'linear-gradient(135deg, rgba(232,223,245,0.12), rgba(244,199,213,0.14))'
                        : 'linear-gradient(135deg, var(--bg-lavender-soft), var(--bg-elevated))',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] uppercase tracking-[0.2em]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Studio Snapshot
                    </span>
                    <Sparkles size={15} style={{ color: 'var(--accent-secondary)' }} />
                  </div>

                  {/* Minimalist Abstract Botanical / Editorial Graphic */}
                  <div className="my-auto flex items-center justify-center">
                    <div
                      className="w-24 h-24 rounded-full border flex items-center justify-center"
                      style={{
                        borderColor: 'var(--border-strong)',
                        backgroundColor: 'var(--bg-secondary)',
                      }}
                    >
                      <span
                        className="font-display italic text-2xl"
                        style={{ color: 'var(--accent-secondary)' }}
                      >
                        {personal.monogram}
                      </span>
                    </div>
                  </div>

                  <p
                    className="text-xs text-center"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Optional workspace or editorial photo placeholder
                  </p>
                </div>
              )}
            </EditorialCard>

            {/* Personal Philosophy Quote */}
            <EditorialCard
              className="p-6"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <Quote size={20} style={{ color: 'var(--accent-secondary)' }} />
              <blockquote
                className="mt-3 font-display italic text-lg leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                &ldquo;{about.philosophyQuote}&rdquo;
              </blockquote>
              <p
                className="mt-3 text-xs uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
              >
                Personal Philosophy
              </p>
            </EditorialCard>

            {/* Professional Interests Tags */}
            <div className="space-y-3">
              <p
                className="text-xs uppercase tracking-[0.2em] font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Professional Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
