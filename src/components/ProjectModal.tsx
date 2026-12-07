import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { ProjectItem } from '../config/portfolio';
import { GithubIcon } from './BrandIcons';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          style={{
            backgroundColor: 'rgba(29, 20, 25, 0.62)',
            backdropFilter: 'blur(8px)',
          }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto p-6 sm:p-9 relative"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              borderRadius: 'var(--radius-card)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="sticky top-0 float-right w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <X size={17} />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span
                  className="text-xs font-medium uppercase tracking-[0.2em]"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Case Study {project.number}
                </span>
                <span
                  className="px-3 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--bg-accent-soft)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {project.category}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-medium leading-tight"
              >
                {project.title}
              </h3>
              <p
                className="mt-3 text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {project.shortDescription}
              </p>
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap gap-3 mt-6 pb-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--accent-strong)',
                    color: 'var(--bg-primary)',
                    borderRadius: 'var(--radius-button)',
                  }}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 'var(--radius-button)',
                  }}
                >
                  <GithubIcon size={14} />
                  <span>View Source</span>
                </a>
              )}
            </div>

            {/* Case Study Details */}
            <div className="space-y-6 mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div
                  className="p-5 rounded-2xl"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h4
                    className="text-xs uppercase tracking-[0.18em] font-medium mb-2"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Problem Statement
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.details.problemStatement}
                  </p>
                </div>

                <div
                  className="p-5 rounded-2xl"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h4
                    className="text-xs uppercase tracking-[0.18em] font-medium mb-2"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Project Objective
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.details.objective}
                  </p>
                </div>
              </div>

              {/* Key Features */}
              <div>
                <h4
                  className="text-xs uppercase tracking-[0.18em] font-medium mb-3"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.details.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 mt-0.5"
                        style={{ color: 'var(--accent-secondary)' }}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges & Outcomes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.18em] font-medium mb-2"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Challenges
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.details.challenges}
                  </p>
                </div>

                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.18em] font-medium mb-2"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Outcomes
                  </h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.details.outcomes}
                  </p>
                </div>
              </div>

              {/* Screenshots / Visual Previews */}
              {project.details.screenshots.length > 0 && (
                <div>
                  <h4
                    className="text-xs uppercase tracking-[0.18em] font-medium mb-3"
                    style={{ color: 'var(--accent-secondary)' }}
                  >
                    Visual Previews
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.details.screenshots.map((shot) => (
                      <div
                        key={shot.title}
                        className="p-4 rounded-2xl"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        {shot.imageUrl ? (
                          <img
                            src={shot.imageUrl}
                            alt={shot.title}
                            className="w-full aspect-video object-cover rounded-xl mb-3"
                          />
                        ) : (
                          <div
                            className="w-full aspect-video rounded-xl mb-3 p-4 flex flex-col justify-between"
                            style={{
                              background: `linear-gradient(135deg, ${shot.palette[0]}, ${shot.palette[1]})`,
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] uppercase tracking-[0.2em] text-[#493642]/80">
                                Preview Frame
                              </span>
                              <Sparkles size={14} className="text-[#493642]/70" />
                            </div>
                            <div className="flex items-center gap-1.5">
                              {shot.palette.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-4 h-4 rounded-full border border-white/60"
                                  style={{ backgroundColor: hex }}
                                  title={hex}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                        <p className="text-sm font-medium">{shot.title}</p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {shot.caption}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technologies */}
              <div>
                <h4
                  className="text-xs uppercase tracking-[0.18em] font-medium mb-2.5"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
