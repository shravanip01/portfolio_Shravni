import { Compass, FlaskConical, Heart, Quote, Sparkles, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';

export function CreativeSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'creative');
  const motionPreset = useMotionPreset();
  const { creative } = config;

  return (
    <section id="creative" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '06 · Personal Moodboard'}
          heading={meta?.heading ?? 'Creative'}
          accentWord={meta?.accentWord ?? 'Corner'}
          description={meta?.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Quote Feature Card */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration }}
            className="md:col-span-7"
          >
            <EditorialCard
              className="p-7 sm:p-9 h-full flex flex-col justify-between"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <Quote size={24} style={{ color: 'var(--accent-secondary)' }} />
              <blockquote
                className="my-6 font-display italic text-2xl sm:text-3xl leading-snug"
                style={{ color: 'var(--text-primary)' }}
              >
                &ldquo;{creative.quote}&rdquo;
              </blockquote>
              <p
                className="text-xs uppercase tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
              >
                — {creative.quoteAuthor}
              </p>
            </EditorialCard>
          </motion.div>

          {/* Currently Learning */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration, delay: 0.08 }}
            className="md:col-span-5"
          >
            <EditorialCard interactive className="p-6 sm:p-7 h-full">
              <div className="flex items-center gap-2.5 mb-4">
                <Compass size={18} style={{ color: 'var(--accent-secondary)' }} />
                <h3
                  className="font-display text-xl font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Currently Learning
                </h3>
              </div>
              <ul className="space-y-3">
                {creative.currentlyLearning.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-5 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <p
                  className="text-xs uppercase tracking-[0.18em] mb-3"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Favourite Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {creative.favouriteTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </EditorialCard>
          </motion.div>

          {/* Creative Experiments */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration, delay: 0.12 }}
            className="md:col-span-6"
          >
            <EditorialCard interactive className="p-6 sm:p-7 h-full">
              <div className="flex items-center gap-2.5 mb-4">
                <FlaskConical size={18} style={{ color: 'var(--accent-secondary)' }} />
                <h3
                  className="font-display text-xl font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Creative Experiments
                </h3>
              </div>
              <div className="space-y-4">
                {creative.creativeExperiments.map((exp) => (
                  <div
                    key={exp.title}
                    className="p-4 rounded-2xl"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <h4
                      className="text-sm font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {exp.title}
                    </h4>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {exp.note}
                    </p>
                  </div>
                ))}
              </div>
            </EditorialCard>
          </motion.div>

          {/* Personal Goals & Interests */}
          <motion.div
            initial={{ opacity: 0, y: motionPreset.initialY }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: motionPreset.duration, delay: 0.16 }}
            className="md:col-span-6"
          >
            <EditorialCard interactive className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Target size={18} style={{ color: 'var(--accent-secondary)' }} />
                  <h3
                    className="font-display text-xl font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Personal Goals
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {creative.personalGoals.map((goal) => (
                    <li
                      key={goal}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <Sparkles
                        size={14}
                        className="shrink-0 mt-1"
                        style={{ color: 'var(--accent-secondary)' }}
                      />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-2 mb-3">
                  <Heart size={14} style={{ color: 'var(--accent-secondary)' }} />
                  <span
                    className="text-xs uppercase tracking-[0.18em]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Off-Screen Inspirations
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {creative.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1 rounded-full text-xs"
                      style={{
                        backgroundColor: 'var(--bg-lavender-soft)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </EditorialCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
