import { ArrowUpRight, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { usePortfolio } from '../context/ThemeContext';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';

export function AchievementsSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'experience');
  const motionPreset = useMotionPreset();

  // Automatically hide this section when no information has been added
  if (config.experienceAndAchievements.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '05 · Milestones'}
          heading={meta?.heading ?? 'Experience &'}
          accentWord={meta?.accentWord ?? 'Achievements'}
          description={meta?.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.experienceAndAchievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: motionPreset.initialY }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: motionPreset.duration,
                delay: Math.min(idx * 0.08, 0.25),
              }}
            >
              <EditorialCard interactive className="p-6 h-full flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-accent-soft)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Award size={12} />
                      {item.type}
                    </span>
                    <span
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.period}
                    </span>
                  </div>

                  <h3
                    className="font-display text-xl font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm font-medium mt-0.5"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    {item.organization}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium hover:underline pt-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span>View Credential</span>
                    <ArrowUpRight size={13} />
                  </a>
                )}
              </EditorialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
