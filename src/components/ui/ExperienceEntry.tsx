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
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative pl-12 pb-10"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-4 top-10 bottom-0 w-px"
          style={{ background: 'linear-gradient(to bottom, rgba(57,135,255,0.3), transparent)' }}
        />
      )}

      {/* Timeline dot */}
      <div
        className="absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-bold border"
        style={{
          background: '#111C2E',
          borderColor: 'rgba(57,135,255,0.3)',
          color: '#3987FF',
        }}
      >
        {num}
      </div>

      {/* Card */}
      <div
        className="rounded-xl overflow-hidden transition-all duration-200"
        style={{
          background: '#111C2E',
          border: `1px solid ${expanded ? 'rgba(57,135,255,0.25)' : 'rgba(255,255,255,0.05)'}`,
        }}
      >
        {/* Header — always visible */}
        <button
          onClick={() => setExpanded(v => !v)}
          className="w-full text-left p-5 flex items-start justify-between gap-4 group"
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded"
                style={{ background: 'rgba(57,135,255,0.1)', color: '#3987FF' }}>
                {experience.jobTitle}
              </span>
            </div>
            <h3 className="text-base font-bold" style={{ color: '#F5F7FA' }}>
              {experience.company}
            </h3>
            <div className="flex flex-wrap gap-4 mt-1.5">
              <span className="flex items-center gap-1.5 text-xs" style={{ color: '#5A6478' }}>
                <Calendar size={11} />
                {experience.startDate} — {experience.endDate}
              </span>
              <span className="flex items-center gap-1.5 text-xs" style={{ color: '#5A6478' }}>
                <MapPin size={11} />
                {experience.location}
              </span>
            </div>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="shrink-0 mt-1"
          >
            <ChevronDown size={18} style={{ color: '#5A6478' }} />
          </motion.div>
        </button>

        {/* Expandable detail */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="detail"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 flex flex-col gap-5"
                style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>

                {/* Description */}
                <p className="text-sm leading-relaxed pt-4" style={{ color: '#A8B3C5' }}>
                  {experience.description}
                </p>

                {/* Responsibilities */}
                {experience.responsibilities.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5"
                      style={{ color: '#5A6478' }}>
                      <CheckCircle2 size={12} style={{ color: '#3987FF' }} />
                      Responsibilities
                    </p>
                    <ul className="flex flex-col gap-2">
                      {experience.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#A8B3C5' }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: '#3987FF' }} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Achievements */}
                {experience.achievements && experience.achievements.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-3 flex items-center gap-1.5"
                      style={{ color: '#5A6478' }}>
                      <Star size={12} style={{ color: '#f59e0b' }} />
                      Highlights
                    </p>
                    <ul className="flex flex-col gap-2">
                      {experience.achievements.map((a, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#A8B3C5' }}>
                          <span className="mt-1.5 w-1 h-1 rounded-full shrink-0" style={{ background: '#f59e0b' }} />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Technologies */}
                {experience.technologies && experience.technologies.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-2.5 flex items-center gap-1.5"
                      style={{ color: '#5A6478' }}>
                      <Code2 size={12} style={{ color: '#35D6E8' }} />
                      Technologies & Tools
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map(t => (
                        <span key={t} className="px-2.5 py-1 rounded text-xs font-mono"
                          style={{ background: 'rgba(53,214,232,0.08)', color: '#35D6E8', border: '1px solid rgba(53,214,232,0.2)' }}>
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
