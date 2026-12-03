'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Briefcase, Sparkles, Tag } from 'lucide-react';
import { Project } from '@/data/portfolio';

interface ProjectsProps {
  data: Project[];
}

const CATEGORY_COLORS: Record<string, string> = {
  'Project Implementation': '#3987FF',
  'Application Implementation': '#35D6E8',
  'Security Implementation': '#a78bfa',
  'Hardware Implementation': '#34d399',
  'System Development': '#f59e0b',
  'Integration': '#f97316',
  'Web Application': '#ec4899',
};

function getCategoryColor(cat: string) {
  return CATEGORY_COLORS[cat] ?? '#3987FF';
}

export function Projects({ data }: ProjectsProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24" style={{ background: '#0B1220' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-12">
          <p className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>// PROJECT_SHOWCASE</p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: '#F5F7FA' }}>
                Selected Work
              </h2>
              <p className="text-base" style={{ color: '#A8B3C5' }}>
                IT projects and implementations — click any row to view details.
              </p>
            </div>
            <span className="font-mono text-xs px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(57,135,255,0.1)', color: '#3987FF', border: '1px solid rgba(57,135,255,0.2)' }}>
              {data.length} PROJECTS
            </span>
          </div>
        </motion.div>

        {/* Numbered list */}
        <div className="flex flex-col" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {data.map((project, i) => {
            const color = getCategoryColor(project.category);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <button
                  onClick={() => setSelected(project)}
                  className="w-full text-left group flex items-center gap-5 py-5 px-4 transition-all duration-150 rounded-lg"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(57,135,255,0.04)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'transparent')}
                >
                  {/* Number */}
                  <span className="font-mono text-sm font-bold w-8 shrink-0 transition-colors duration-150"
                    style={{ color: 'rgba(57,135,255,0.3)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = color)}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Category badge */}
                  <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded text-xs font-medium shrink-0"
                    style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}>
                    {project.category}
                  </span>

                  {/* Title + description */}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm sm:text-base transition-colors duration-150 group-hover:text-white truncate"
                      style={{ color: '#F5F7FA' }}>
                      {project.title}
                    </p>
                    <p className="text-xs mt-0.5 truncate" style={{ color: '#5A6478' }}>
                      {project.role} &nbsp;·&nbsp; {project.technologies.slice(0, 3).join(', ')}
                      {project.technologies.length > 3 ? ` +${project.technologies.length - 3}` : ''}
                    </p>
                  </div>

                  {/* Arrow */}
                  <ArrowUpRight size={16} className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                    style={{ color }} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div key="backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(11,18,32,0.88)', backdropFilter: 'blur(6px)' }}
              onClick={() => setSelected(null)}
            />
            <motion.div key="modal"
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl pointer-events-auto"
                style={{ background: '#17243A', border: '1px solid rgba(57,135,255,0.2)', boxShadow: '0 24px 64px rgba(11,18,32,0.7)' }}
                onClick={e => e.stopPropagation()}
              >
                {/* Close */}
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(57,135,255,0.1)', color: '#A8B3C5' }}
                  aria-label="Close">
                  <X size={16} />
                </button>

                {/* Banner */}
                <div className="h-32 rounded-t-2xl flex items-center justify-center overflow-hidden relative"
                  style={{ background: '#0B1220' }}>
                  <div className="absolute inset-0"
                    style={{
                      backgroundImage: 'radial-gradient(circle, rgba(57,135,255,0.07) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }} />
                  <span className="relative font-black text-7xl select-none"
                    style={{ color: `${getCategoryColor(selected.category)}18` }}>
                    {selected.category.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-3"
                      style={{ background: `${getCategoryColor(selected.category)}12`, color: getCategoryColor(selected.category), border: `1px solid ${getCategoryColor(selected.category)}25` }}>
                      <Tag size={11} />{selected.category}
                    </span>
                    <h2 className="text-xl font-bold" style={{ color: '#F5F7FA' }}>{selected.title}</h2>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: '#A8B3C5' }}>{selected.description}</p>

                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase size={13} style={{ color: '#3987FF' }} />
                    <span className="font-medium" style={{ color: '#3987FF' }}>Role:</span>
                    <span style={{ color: '#A8B3C5' }}>{selected.role}</span>
                  </div>

                  <div className="p-4 rounded-xl flex items-start gap-3"
                    style={{ background: 'rgba(57,135,255,0.06)', border: '1px solid rgba(57,135,255,0.12)' }}>
                    <Sparkles size={15} style={{ color: '#35D6E8' }} className="shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#35D6E8' }}>Key Contribution</p>
                      <p className="text-sm leading-relaxed" style={{ color: '#A8B3C5' }}>{selected.keyContribution}</p>
                    </div>
                  </div>

                  {selected.technologies.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#5A6478' }}>Technologies</p>
                      <div className="flex flex-wrap gap-2">
                        {selected.technologies.map(t => (
                          <span key={t} className="px-2.5 py-1 rounded text-xs font-mono"
                            style={{ background: 'rgba(57,135,255,0.1)', color: '#3987FF', border: '1px solid rgba(57,135,255,0.2)' }}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
