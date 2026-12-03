'use client';

import { motion } from 'framer-motion';
import { Tag, Briefcase } from 'lucide-react';
import { Project } from '@/data/portfolio';

interface ProjectCardProps {
  project: Project;
  onOpen?: (project: Project) => void;
}

/** Generate category initials for the SVG placeholder */
function categoryInitials(category: string): string {
  return category
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 0 24px rgba(57,135,255,0.18)' }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={() => onOpen?.(project)}
      className="group flex flex-col rounded-xl overflow-hidden cursor-pointer"
      style={{
        background: '#17243A',
        border: '1px solid rgba(57,135,255,0.15)',
      }}
    >
      {/* SVG placeholder image */}
      <div
        className="relative w-full h-44 overflow-hidden flex items-center justify-center"
        style={{ background: '#0B1220' }}
      >
        {/* Tech grid pattern */}
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id={`grid-${project.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(57,135,255,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-${project.id})`} />
        </svg>
        {/* Category initials */}
        <span
          className="relative z-10 text-5xl font-black select-none"
          style={{ color: 'rgba(57,135,255,0.18)' }}
        >
          {categoryInitials(project.category)}
        </span>
        {/* Category badge */}
        <span
          className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
          style={{
            background: 'rgba(57,135,255,0.15)',
            color: '#3987FF',
            border: '1px solid rgba(57,135,255,0.3)',
          }}
        >
          <Tag size={11} />
          {project.category}
        </span>
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, #17243A 0%, transparent 60%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 p-5 flex-1">
        <h3
          className="text-base font-bold leading-snug transition-colors"
          style={{ color: '#F5F7FA' }}
        >
          {project.title}
        </h3>

        {/* Description — 2 lines max via CSS */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{
            color: '#A8B3C5',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        {/* Role */}
        <div className="flex items-center gap-2 text-sm">
          <Briefcase size={13} style={{ color: '#3987FF' }} className="shrink-0" />
          <span style={{ color: '#3987FF' }} className="font-medium">
            Role:
          </span>
          <span style={{ color: '#A8B3C5' }}>{project.role}</span>
        </div>

        {/* Technology badges */}
        {project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded text-xs font-mono"
                style={{
                  background: 'rgba(57,135,255,0.08)',
                  color: '#A8B3C5',
                  border: '1px solid rgba(57,135,255,0.14)',
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
