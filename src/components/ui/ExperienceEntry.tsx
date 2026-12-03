'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Calendar, CheckCircle2, Star, Code2 } from 'lucide-react';
import { WorkExperience } from '@/data/portfolio';

interface ExperienceEntryProps {
  experience: WorkExperience;
  index: number;
  isLast: boolean;
}

export function ExperienceEntry({ experience, index, isLast }: ExperienceEntryProps) {
  const [expanded, setExpanded] = useState(index === 0);
  const num = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="relative pl-14 pb-8"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-5 top-10 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, #E2E8F0 60%, transparent)' }} />
      )}
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2"
        style={{ background: '#fff', borderColor: '#E2E8F0', color: '#2563EB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {num}
      </div>

      {/* Card */}
      <div className="rounded-2xl overflow-hidden transition-all duration-200"
        style={{ background: '#fff', border: '1px solid', borderColor: expanded ? 'rgba(37,99,235,0.2)' : '#E2E8F0', boxShadow: expanded ? '0 4px 20px rgba(37,99,235,0.08)' : '0 1px 4px rgba(0,0,0,0.04)' }}>

        {/* Header */}
        <button onClick={() => setExpanded(v => !v)}
          className="w-full text-left p-5 flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold mb-2"
              style={{ background: 'rgba(37,99,235,0.08)', color: '#2563EB' }}>
              {experience.jobTitle}
            </span>
            <h3 className="text-base font-bold" style={{ color: '#17243A' }}>{experience.company}</h3>
            <div className="flex flex-wrap gap-4 mt-1.5">
              <span className="flex items-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
                <Calendar size={11} />{experience.startDate} — {experience.endDate}
              </span>
              <span className="flex items-center gap-1.5 text-xs" style={{ color: '#94A3B8' }}>
                <MapPin size={11} />{experience.location}
              </span>
            </div>
          </div>
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={18} style={{ color: '#94A3B8' }} />
          </motion.div>
        </button>

        {/* Detail */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div key="detail"
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }} className="overflow-hidden">
              <div className="px-5 pb-5 flex flex-col gap-5" style={{ borderTop: '1px solid #F1F5F9' }}>
                <p className="text-sm leading-relaxed pt-4" style={{ color: '#526176' }}>{experience.description}</p>

                {experience.responsibilities.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#94A3B8' }}>
                      <CheckCircle2 size={12} style={{ color: '#2563EB' }} />Responsibilities
                    </p>
                    <ul className="flex flex-col gap-2">
                      {experience.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#526176' }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: '#2563EB' }} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {experience.achievements && experience.achievements.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#94A3B8' }}>
                      <Star size={12} style={{ color: '#D97706' }} />Highlights
                    </p>
                    <ul className="flex flex-col gap-2">
                      {experience.achievements.map((a, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#526176' }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: '#D97706' }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {experience.technologies && experience.technologies.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2.5 flex items-center gap-1.5" style={{ color: '#94A3B8' }}>
                      <Code2 size={12} style={{ color: '#0891B2' }} />Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map(t => (
                        <span key={t} className="px-2.5 py-1 rounded text-xs font-medium"
                          style={{ background: 'rgba(8,145,178,0.08)', color: '#0891B2', border: '1px solid rgba(8,145,178,0.2)' }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
