import { useMemo, useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '../config/portfolio';
import { usePortfolio } from '../context/ThemeContext';
import { GithubIcon } from './BrandIcons';
import { EditorialCard, SectionHeader, useMotionPreset } from './EditorialUI';
import { ProjectModal } from './ProjectModal';

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const { design } = usePortfolio();

  if (project.thumbnailUrl) {
    return (
      <img
        src={project.thumbnailUrl}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  const toneGradient =
    project.accentTone === 'lavender'
      ? design.mode === 'dark'
        ? 'linear-gradient(135deg, rgba(232,223,245,0.22), rgba(184,161,217,0.14))'
        : 'linear-gradient(135deg, #E8DFF5 0%, #FAF8FF 100%)'
      : project.accentTone === 'mauve'
      ? design.mode === 'dark'
        ? 'linear-gradient(135deg, rgba(184,138,154,0.24), rgba(73,54,66,0.3))'
        : 'linear-gradient(135deg, #F4C7D5 0%, #EADBD0 100%)'
      : design.mode === 'dark'
      ? 'linear-gradient(135deg, rgba(244,199,213,0.2), rgba(232,223,245,0.14))'
      : 'linear-gradient(135deg, #FFF9F5 0%, #F4C7D5 100%)';

  return (
    <div
      className="w-full h-full p-6 flex flex-col justify-between relative overflow-hidden"
      style={{ background: toneGradient }}
    >
      <div className="flex items-center justify-between">
        <span
          className="font-display italic text-lg"
          style={{ color: 'var(--text-primary)' }}
        >
          No. {project.number}
        </span>
        <span
          className="px-3 py-1 rounded-full text-[11px] font-medium"
          style={{
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Editorial abstract browser / magazine frame */}
      <div
        className="mt-4 rounded-xl p-4 transition-transform duration-500 group-hover:-translate-y-1"
        style={{
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <div className="flex items-center gap-1.5 mb-3">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--accent-primary)' }}
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--bg-lavender-soft)' }}
          />
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: 'var(--border-strong)' }}
          />
        </div>
        <p
          className="font-display text-base font-medium truncate"
          style={{ color: 'var(--text-primary)' }}
        >
          {project.title}
        </p>
        <p
          className="text-[11px] mt-1 line-clamp-1"
          style={{ color: 'var(--text-muted)' }}
        >
          {project.technologies.join(' · ')}
        </p>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { config, sections } = usePortfolio();
  const meta = sections.find((s) => s.id === 'projects');
  const motionPreset = useMotionPreset();

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(config.projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [config.projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return config.projects;
    return config.projects.filter((p) => p.category === selectedCategory);
  }, [config.projects, selectedCategory]);

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeader
            eyebrow={meta?.eyebrow ?? '03 · Selected Works'}
            heading={meta?.heading ?? 'Featured'}
            accentWord={meta?.accentWord ?? 'Projects'}
            description={meta?.description}
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 pb-2 md:pb-12"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat)}
                  className="px-4 py-2 text-xs font-medium transition-all duration-200 cursor-pointer"
                  style={{
                    borderRadius: 'var(--radius-button)',
                    backgroundColor: isActive
                      ? 'var(--accent-strong)'
                      : 'var(--bg-secondary)',
                    color: isActive
                      ? 'var(--bg-primary)'
                      : 'var(--text-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7">
          {filteredProjects.map((project, idx) => {
            const isLead = idx === 0 && selectedCategory === 'All';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: motionPreset.initialY }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: motionPreset.duration,
                  delay: Math.min(idx * 0.08, 0.28),
                }}
                className={isLead ? 'md:col-span-12' : 'md:col-span-6'}
              >
                <EditorialCard
                  interactive
                  className={`group overflow-hidden h-full grid ${
                    isLead ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  {/* Thumbnail */}
                  <div
                    className={`${
                      isLead
                        ? 'lg:col-span-6 min-h-[260px] lg:min-h-[340px]'
                        : 'aspect-[16/10]'
                    } overflow-hidden`}
                  >
                    <ProjectThumbnail project={project} />
                  </div>

                  {/* Content */}
                  <div
                    className={`${
                      isLead ? 'lg:col-span-6 p-7 sm:p-9' : 'p-6 sm:p-7'
                    } flex flex-col justify-between gap-5`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="text-xs uppercase tracking-[0.2em] font-medium"
                          style={{ color: 'var(--accent-secondary)' }}
                        >
                          {project.category}
                        </span>
                        {project.featured && (
                          <span
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                            style={{
                              backgroundColor: 'var(--bg-accent-soft)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            Featured
                          </span>
                        )}
                      </div>

                      <h3
                        className={`font-display font-medium leading-snug ${
                          isLead ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        }`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {project.title}
                      </h3>

                      <p
                        className="mt-3 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {project.shortDescription}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div
                      className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--accent-strong)',
                          color: 'var(--bg-primary)',
                          borderRadius: 'var(--radius-button)',
                        }}
                      >
                        <Eye size={14} />
                        <span>View Details</span>
                      </button>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub`}
                            className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            <GithubIcon size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} Live Demo`}
                            className="inline-flex items-center gap-1 text-xs font-medium hover:underline"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            <span>Live</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </EditorialCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
