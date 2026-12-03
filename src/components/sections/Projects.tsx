'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Briefcase, Sparkles, Tag, ArrowUpRight } from 'lucide-react';
import { Project } from '@/data/portfolio';

interface ProjectsProps { data: Project[]; }

const CAT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Project Implementation':     { bg: 'rgba(37,99,235,0.08)',  text: '#2563EB', border: 'rgba(37,99,235,0.2)' },
  'Application Implementation': { bg: 'rgba(8,145,178,0.08)',  text: '#0891B2', border: 'rgba(8,145,178,0.2)' },
  'Security Implementation':    { bg: 'rgba(124,58,237,0.08)', text: '#7C3AED', border: 'rgba(124,58,237,0.2)' },
  'Hardware Implementation':    { bg: 'rgba(22,163,74,0.08)',  text: '#16A34A', border: 'rgba(22,163,74,0.2)' },
  'System Development':         { bg: 'rgba(217,119,6,0.08)',  text: '#D97706', border: 'rgba(217,119,6,0.2)' },
  'Integration':                { bg: 'rgba(249,115,22,0.08)', text: '#F97316', border: 'rgba(249,115,22,0.2)' },
  'Web Application':            { bg: 'rgba(219,39,119,0.08)', text: '#DB2777', border: 'rgba(219,39,119,0.2)' },
};

function getCat(cat: string) {
  return CAT_COLORS[cat] ?? { bg: 'rgba(37,99,235,0.08)', text: '#2563EB', border: 'rgba(37,99,235,0.2)' };
}

export function Projects({ data }: ProjectsProps) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24" style={{ background: '#F5F7FB' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>Portfolio</p>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-2" style={{ color: '#17243A' }}>Selected Work</h2>
              <p className="text-base" style={{ color: '#526176' }}>IT projects and implementations. Click any card for details.</p>
            </div>
            <span className="text-sm font-semibold px-3 py-1.5 rounded-full"
              style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB', border: '1px solid rgba(37,99,235,0.2)' }}>
              {data.length} Projects
            </span>
          </div>
        </motion.div>

        {/* Grid cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((project, i) => {
            const c = getCat(project.category);
            return (
              <motion.div key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <button onClick={() => setSelected(project)}
                  className="w-full text-left rounded-2xl p-5 flex flex-col gap-3 h-full transition-all duration-200 group"
                  style={{
                    background: '#fff',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 24px rgba(37,99,235,0.1)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.2)';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                    (e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0';
                    (e.currentTarget as HTMLElement).style.transform = 'none';
                  }}>
                  {/* Category + arrow */}
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                      style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
                      <Tag size={10} />{project.category}
                    </span>
                    <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5"
                      style={{ color: '#2563EB' }} />
                  </div>
                  {/* Title */}
                  <h3 className="text-sm font-bold leading-snug" style={{ color: '#17243A' }}>{project.title}</h3>
                  {/* Description */}
                  <p className="text-xs leading-relaxed flex-1" style={{ color: '#526176',
                    overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' as const }}>
                    {project.description}
                  </p>
                  {/* Role + tech */}
                  <div>
                    <p className="text-xs font-medium mb-1.5" style={{ color: '#94A3B8' }}>
                      {project.role}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map(t => (
                        <span key={t} className="px-2 py-0.5 rounded text-xs"
                          style={{ background: '#F5F7FB', color: '#526176', border: '1px solid #E2E8F0' }}>
                          {t}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-0.5 rounded text-xs" style={{ background: '#F5F7FB', color: '#94A3B8' }}>
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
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
            <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(17,24,39,0.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setSelected(null)} />
            <motion.div key="md"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
              <div className="relative w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl pointer-events-auto"
                style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
                onClick={e => e.stopPropagation()}>
                {/* Close */}
                <button onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  style={{ color: '#94A3B8' }}><X size={16} /></button>

                {/* Banner */}
                <div className="h-28 rounded-t-2xl flex items-center justify-center overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #EEF2F9 0%, #E8F0FE 100%)' }}>
                  <span className="text-6xl font-black select-none"
                    style={{ color: 'rgba(37,99,235,0.15)' }}>
                    {selected.category.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium mb-3"
                      style={{ background: getCat(selected.category).bg, color: getCat(selected.category).text, border: `1px solid ${getCat(selected.category).border}` }}>
                      <Tag size={10} />{selected.category}
                    </span>
                    <h2 className="text-xl font-bold" style={{ color: '#17243A' }}>{selected.title}</h2>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: '#526176' }}>{selected.description}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <Briefcase size={13} style={{ color: '#2563EB' }} />
                    <span className="font-semibold" style={{ color: '#2563EB' }}>Role:</span>
                    <span style={{ color: '#526176' }}>{selected.role}</span>
                  </div>
                  <div className="p-4 rounded-xl flex items-start gap-3"
                    style={{ background: 'rgba(37,99,235,0.04)', border: '1px solid rgba(37,99,235,0.1)' }}>
                    <Sparkles size={15} style={{ color: '#0891B2' }} className="shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: '#0891B2' }}>Key Contribution</p>
                      <p className="text-sm leading-relaxed" style={{ color: '#526176' }}>{selected.keyContribution}</p>
                    </div>
                  </div>
                  {selected.technologies.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>Technologies</p>
                      <div className="flex flex-wrap gap-2">
                        {selected.technologies.map(t => (
                          <span key={t} className="px-2.5 py-1 rounded text-xs font-medium"
                            style={{ background: '#F5F7FB', color: '#526176', border: '1px solid #E2E8F0' }}>{t}</span>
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
