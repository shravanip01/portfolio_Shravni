import { Award, GraduationCap, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';

export function EducationSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'education');
  const motionPreset = useMotionPreset();

  return (
    <section id="education" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '04 · Academic Foundation'}
          heading={meta?.heading ?? 'Education'}
          accentWord={meta?.accentWord ?? 'Timeline'}
          description={meta?.description}
        />

        <div className="relative pl-6 sm:pl-10 space-y-8">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-3 bottom-3 w-px"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />

          {config.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: motionPreset.initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: motionPreset.duration,
                delay: Math.min(idx * 0.08, 0.25),
              }}
              className="relative"
            >
              {/* Timeline Dot */}
              <div
                aria-hidden="true"
                className="absolute -left-6 sm:-left-10 top-7 w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  backgroundColor: 'var(--bg-accent-soft)',
                  border: '2px solid var(--bg-primary)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent-strong)' }}
                />
              </div>

              <EditorialCard interactive className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em]"
                        style={{ color: 'var(--accent-secondary)' }}
                      >
                        <GraduationCap size={14} />
                        {edu.year}
                      </span>
                      {edu.isPlaceholder && (
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-medium"
                          style={{
                            backgroundColor: 'var(--bg-lavender-soft)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          Editable Placeholder
                        </span>
                      )}
                    </div>

                    <h3
                      className="font-display text-xl sm:text-2xl font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {edu.institution}
                    </h3>
                    <p
                      className="text-sm sm:text-base font-medium"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {edu.degree}
                    </p>
                  </div>

                  {edu.location && (
                    <span
                      className="inline-flex items-center gap-1 text-xs shrink-0"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <MapPin size={13} />
                      {edu.location}
                    </span>
                  )}
                </div>

                {edu.achievements.length > 0 && (
                  <ul className="space-y-2 mt-4">
                    {edu.achievements.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Award
                          size={15}
                          className="shrink-0 mt-1"
                          style={{ color: 'var(--accent-secondary)' }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {edu.additionalInfo && (
                  <p
                    className="mt-4 pt-4 border-t text-xs leading-relaxed"
                    style={{
                      color: 'var(--text-muted)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {edu.additionalInfo}
                  </p>
                )}
              </EditorialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
