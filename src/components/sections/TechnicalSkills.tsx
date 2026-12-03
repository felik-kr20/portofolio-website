'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Headphones, Network, TestTube2, Settings, FileText,
} from 'lucide-react';
import { SkillCategory } from '@/data/portfolio';

interface TechnicalSkillsProps {
  data: SkillCategory[];
}

// Use hardcoded redesigned categories for display — data prop is kept for compatibility
const SKILL_GROUPS = [
  {
    id: 'it-support',
    label: 'IT Support & Troubleshooting',
    icon: Headphones,
    color: '#3987FF',
    skills: [
      'Technical Support', 'Hardware Troubleshooting', 'Software Troubleshooting',
      'PC & Laptop Configuration', 'Printer Maintenance', 'CCTV Installation',
      'User Support', 'Remote Desktop / TeamViewer', 'Call Center Support', 'UMPC Installation',
    ],
  },
  {
    id: 'networking',
    label: 'Networking & Infrastructure',
    icon: Network,
    color: '#35D6E8',
    skills: [
      'LAN / WAN', 'Routing & Switching', 'TCP/IP', 'DNS / DHCP',
      'CCNA Certified', 'Linux Server Basic', 'Carbon Black EDR',
      'Host to Host Monitoring', 'Security Software Implementation',
    ],
  },
  {
    id: 'qa',
    label: 'Quality Assurance & Testing',
    icon: TestTube2,
    color: '#a78bfa',
    skills: [
      'Manual Software Testing', 'Functional Testing', 'Requirement Checking',
      'Bug Identification', 'Bug Reporting', 'Retesting',
      'Regression Testing', 'UAT Support',
    ],
  },
  {
    id: 'implementation',
    label: 'System Implementation',
    icon: Settings,
    color: '#34d399',
    skills: [
      'System Setup & Configuration', 'Application Implementation',
      'HRMS Implementation', 'POS/Kasir Setup', 'TMS Implementation',
      'Website System', 'Petty Cash System', 'User Training', 'Go-Live Support',
    ],
  },
  {
    id: 'docs',
    label: 'Project & Documentation',
    icon: FileText,
    color: '#f59e0b',
    skills: [
      'Project Handling', 'Application PIC', 'Stakeholder Communication',
      'Technical Documentation', 'Daily Reporting', 'Microsoft Excel', 'Microsoft Word',
    ],
  },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

export function TechnicalSkills({ data: _ }: TechnicalSkillsProps) {
  const [activeTab, setActiveTab] = useState(SKILL_GROUPS[0].id);
  const active = SKILL_GROUPS.find(g => g.id === activeTab) ?? SKILL_GROUPS[0];

  return (
    <section id="skills" className="py-24" style={{ background: '#0B1220' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={stagger} className="mb-12">
          <motion.p variants={fadeInUp} className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>
            // TECHNICAL_SKILLS
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#F5F7FA' }}>
            Skills & Expertise
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-base max-w-lg" style={{ color: '#A8B3C5' }}>
            A structured overview of technical competencies across IT support, QA, networking, and project management.
          </motion.p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SKILL_GROUPS.map(group => {
            const Icon = group.icon;
            const isActive = group.id === activeTab;
            return (
              <button
                key={group.id}
                onClick={() => setActiveTab(group.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: isActive ? 'rgba(57,135,255,0.12)' : 'rgba(255,255,255,0.03)',
                  border: isActive ? `1px solid ${group.color}44` : '1px solid rgba(255,255,255,0.06)',
                  color: isActive ? group.color : '#5A6478',
                }}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{group.label}</span>
                <span className="sm:hidden">{group.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active category panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl p-6 sm:p-8"
          style={{
            background: '#111C2E',
            border: `1px solid ${active.color}22`,
          }}
        >
          {/* Panel header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${active.color}18` }}>
              <active.icon size={18} style={{ color: active.color }} />
            </div>
            <div>
              <h3 className="font-bold text-base" style={{ color: '#F5F7FA' }}>{active.label}</h3>
              <p className="text-xs" style={{ color: '#5A6478' }}>{active.skills.length} skills</p>
            </div>
          </div>

          {/* Skill chips */}
          <div className="flex flex-wrap gap-2.5">
            {active.skills.map(skill => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-150 cursor-default"
                style={{
                  background: `${active.color}0f`,
                  border: `1px solid ${active.color}28`,
                  color: '#A8B3C5',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = `${active.color}20`;
                  (e.currentTarget as HTMLElement).style.color = '#F5F7FA';
                  (e.currentTarget as HTMLElement).style.borderColor = `${active.color}60`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = `${active.color}0f`;
                  (e.currentTarget as HTMLElement).style.color = '#A8B3C5';
                  (e.currentTarget as HTMLElement).style.borderColor = `${active.color}28`;
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Summary row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6">
          {SKILL_GROUPS.map(group => {
            const Icon = group.icon;
            const isActive = group.id === activeTab;
            return (
              <button
                key={group.id}
                onClick={() => setActiveTab(group.id)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-150 text-center"
                style={{
                  background: isActive ? `${group.color}12` : 'rgba(255,255,255,0.02)',
                  border: `1px solid ${isActive ? group.color + '30' : 'rgba(255,255,255,0.05)'}`,
                }}
              >
                <Icon size={16} style={{ color: isActive ? group.color : '#5A6478' }} />
                <span className="text-xs leading-tight" style={{ color: isActive ? '#F5F7FA' : '#5A6478' }}>
                  {group.skills.length} skills
                </span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
