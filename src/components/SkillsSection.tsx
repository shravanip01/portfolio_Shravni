import { Code2, Globe, Heart, Palette, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'framer-motion';
import type { SkillCategory } from '../config/portfolio';
import { usePortfolio } from '../context/ThemeContext';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';

const ICON_MAP: Record<SkillCategory['icon'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  sparkles: Sparkles,
  wrench: Wrench,
  palette: Palette,
  heart: Heart,
};

export function SkillsSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'skills');
  const motionPreset = useMotionPreset();

  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow={meta?.eyebrow ?? '02 · Craft & Capabilities'}
          heading={meta?.heading ?? 'Skills &'}
          accentWord={meta?.accentWord ?? 'Expertise'}
          description={meta?.description}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.skills.map((category, idx) => {
            const Icon = ICON_MAP[category.icon] ?? Sparkles;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: motionPreset.initialY }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: motionPreset.duration,
                  delay: Math.min(idx * 0.06, 0.3),
                }}
              >
                <EditorialCard interactive className="p-6 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <h3
                        className="font-display text-xl font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {category.title}
                      </h3>
                      <p
                        className="text-xs mt-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {category.subtitle}
                      </p>
                    </div>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor:
                          idx % 2 === 0
                            ? 'var(--bg-accent-soft)'
                            : 'var(--bg-lavender-soft)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Icon size={18} />
                    </div>
                  </div>

                  {/* Clean editable skill tags — no invented proficiency bars */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-transform duration-200 hover:-translate-y-0.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <span>{skill.name}</span>
                        {skill.tag && (
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              color: 'var(--text-muted)',
                            }}
                          >
                            {skill.tag}
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </EditorialCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
