'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Network, TestTube2, Settings, FileText } from 'lucide-react';
import { SkillCategory } from '@/data/portfolio';

interface TechnicalSkillsProps { data: SkillCategory[]; }

const GROUPS = [
  {
    id: 'it-support', label: 'IT Support & Troubleshooting', icon: Headphones, color: '#2563EB',
    skills: ['Technical Support','Hardware Troubleshooting','Software Troubleshooting','PC & Laptop Configuration','Printer Maintenance','CCTV Installation','User Support','Remote Desktop / TeamViewer','Call Center Support','UMPC Installation'],
  },
  {
    id: 'networking', label: 'Networking & Infrastructure', icon: Network, color: '#0891B2',
    skills: ['LAN / WAN','Routing & Switching','TCP/IP','DNS / DHCP','CCNA Certified','Linux Server Basic','Carbon Black EDR','Host to Host Monitoring','Security Software Implementation'],
  },
  {
    id: 'qa', label: 'Quality Assurance & Testing', icon: TestTube2, color: '#7C3AED',
    skills: ['Manual Software Testing','Functional Testing','Requirement Checking','Bug Identification','Bug Reporting','Retesting','Regression Testing','UAT Support'],
  },
  {
    id: 'implementation', label: 'System Implementation', icon: Settings, color: '#16A34A',
    skills: ['System Setup & Configuration','Application Implementation','HRMS Implementation','POS/Kasir Setup','TMS Implementation','Website System','Petty Cash System','User Training','Go-Live Support'],
  },
  {
    id: 'docs', label: 'Project & Documentation', icon: FileText, color: '#D97706',
    skills: ['Project Handling','Application PIC','Stakeholder Communication','Technical Documentation','Daily Reporting','Microsoft Excel','Microsoft Word'],
  },
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

export function TechnicalSkills({ data: _ }: TechnicalSkillsProps) {
  const [activeId, setActiveId] = useState(GROUPS[0].id);
  const active = GROUPS.find(g => g.id === activeId)!;

  return (
    <section id="skills" className="py-24" style={{ background: '#F5F7FB' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-12">
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>Skills & Expertise</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold mb-3" style={{ color: '#17243A' }}>Technical Competencies</motion.h2>
          <motion.p variants={fadeUp} className="text-base max-w-lg" style={{ color: '#526176' }}>
            Structured overview of technical skills across IT support, QA, networking, and project management.
          </motion.p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2.5 mb-6">
          {GROUPS.map(g => {
            const Icon = g.icon;
            const isActive = g.id === activeId;
            return (
              <button key={g.id} onClick={() => setActiveId(g.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: isActive ? g.color : '#fff',
                  color: isActive ? '#fff' : '#526176',
                  border: `1px solid ${isActive ? g.color : '#E2E8F0'}`,
                  boxShadow: isActive ? `0 4px 12px ${g.color}30` : '0 1px 3px rgba(0,0,0,0.04)',
                }}>
                <Icon size={14} />
                <span className="hidden sm:inline">{g.label}</span>
                <span className="sm:hidden">{g.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active panel */}
        <motion.div key={activeId} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl p-6 sm:p-8"
          style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${active.color}12` }}>
              <active.icon size={18} style={{ color: active.color }} />
            </div>
            <div>
              <h3 className="font-bold text-base" style={{ color: '#17243A' }}>{active.label}</h3>
              <p className="text-xs" style={{ color: '#94A3B8' }}>{active.skills.length} skills</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {active.skills.map(skill => (
              <span key={skill}
                className="px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-150 cursor-default"
                style={{ background: '#F5F7FB', border: '1px solid #E2E8F0', color: '#526176' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = `${active.color}0f`;
                  (e.currentTarget as HTMLElement).style.borderColor = `${active.color}30`;
                  (e.currentTarget as HTMLElement).style.color = active.color;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = '#F5F7FB';
                  (e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0';
                  (e.currentTarget as HTMLElement).style.color = '#526176';
                }}>
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Summary mini cards */}
        <div className="grid grid-cols-5 gap-3 mt-5">
          {GROUPS.map(g => {
            const isActive = g.id === activeId;
            return (
              <button key={g.id} onClick={() => setActiveId(g.id)}
                className="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all text-center"
                style={{
                  background: isActive ? `${g.color}0a` : '#fff',
                  border: `1px solid ${isActive ? g.color + '25' : '#E2E8F0'}`,
                }}>
                <g.icon size={15} style={{ color: isActive ? g.color : '#94A3B8' }} />
                <span className="text-xs" style={{ color: isActive ? g.color : '#94A3B8' }}>{g.skills.length}</span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
