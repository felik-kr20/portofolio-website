'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Award, GraduationCap, Puzzle, Shield, Lightbulb, MessageCircle, Users, Heart } from 'lucide-react';
import { PersonalInfo } from '@/data/portfolio';

interface AboutProps { data: PersonalInfo; }

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.07 } } };
const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const TRAITS = [
  { label: 'Problem Solver',     icon: Puzzle,         color: '#2563EB' },
  { label: 'Detail Oriented',    icon: Shield,         color: '#0891B2' },
  { label: 'Responsible',        icon: CheckCircle2,   color: '#16A34A' },
  { label: 'Adaptable',          icon: Lightbulb,      color: '#D97706' },
  { label: 'Good Communication', icon: MessageCircle,  color: '#7C3AED' },
  { label: 'Team Collaboration', icon: Users,          color: '#DB2777' },
];

export function About({ data }: AboutProps) {
  return (
    <section id="about" className="py-24" style={{ background: '#fff' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="mb-14">
          <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>
            About Me
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold" style={{ color: '#17243A' }}>
            Professional Profile
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-[auto_1fr] gap-14 items-start">

          {/* LEFT — Photo */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="flex flex-col items-center lg:items-start gap-5">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(56,189,248,0.15))' }} />
              <div className="relative rounded-2xl overflow-hidden bg-white" style={{ width: 220, height: 270, boxShadow: '0 8px 32px rgba(37,99,235,0.1)' }}>
                <Image src="/images/profile.png" alt={data.name} fill className="object-cover object-top" />
              </div>
              {/* Name tag */}
              <div className="absolute -bottom-5 left-3 right-3 rounded-xl px-4 py-2.5"
                style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}>
                <p className="font-bold text-sm" style={{ color: '#17243A' }}>{data.name}</p>
                <p className="text-xs" style={{ color: '#526176' }}>IT Support & IT QA Specialist</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2.5 mt-8 w-full" style={{ maxWidth: 220 }}>
              {[
                { value: '4+', label: 'Years Exp.', icon: Briefcase },
                { value: '9+', label: 'Projects',   icon: CheckCircle2 },
                { value: '4',  label: 'Certs.',     icon: Award },
              ].map(({ value, label, icon: Icon }) => (
                <div key={label} className="flex flex-col items-center gap-1 p-2.5 rounded-xl text-center"
                  style={{ background: '#F5F7FB', border: '1px solid #E2E8F0' }}>
                  <Icon size={14} style={{ color: '#2563EB' }} />
                  <span className="text-lg font-bold" style={{ color: '#17243A' }}>{value}</span>
                  <span className="text-xs leading-tight" style={{ color: '#94A3B8' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="flex items-start gap-3 p-4 rounded-xl w-full"
              style={{ background: 'rgba(37,99,235,0.04)', border: '1px solid rgba(37,99,235,0.12)', maxWidth: 220 }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,99,235,0.1)' }}>
                <GraduationCap size={16} style={{ color: '#2563EB' }} />
              </div>
              <div>
                <p className="font-bold text-xs" style={{ color: '#17243A' }}>STMIK Nusa Mandiri</p>
                <p className="text-xs" style={{ color: '#526176' }}>S1 Teknik Informatika</p>
                <p className="text-xs" style={{ color: '#94A3B8' }}>2020 · IPK 3.61</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
            className="flex flex-col gap-7">

            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#94A3B8' }}>Professional Summary</p>
              <div className="flex flex-col gap-3">
                {Array.isArray(data.aboutBio)
                  ? data.aboutBio.map((para, i) => (
                      <p key={i} className="text-base leading-relaxed" style={{ color: '#526176' }}>{para}</p>
                    ))
                  : <p className="text-base leading-relaxed" style={{ color: '#526176' }}>{data.aboutBio}</p>
                }
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#94A3B8' }}>Core Focus Areas</p>
              <div className="flex flex-col gap-2.5">
                {[
                  { title: 'IT Support & Technical Service', desc: 'End-user support, hardware/software troubleshooting, remote assistance, system configuration.' },
                  { title: 'Software QA & Manual Testing', desc: 'Functional testing, bug identification & reporting, retesting, regression testing, UAT.' },
                  { title: 'System Implementation & Project PIC', desc: 'Application setup, client training, go-live coordination, stakeholder communication.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-3 p-3.5 rounded-xl"
                    style={{ background: '#F5F7FB', border: '1px solid #E2E8F0' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: '#2563EB' }} />
                    <div>
                      <p className="text-sm font-semibold mb-0.5" style={{ color: '#17243A' }}>{title}</p>
                      <p className="text-xs" style={{ color: '#526176' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: '#94A3B8' }}>Professional Traits</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TRAITS.map(({ label, icon: Icon, color }) => (
                  <div key={label} className="flex items-center gap-2.5 p-3 rounded-xl transition-all duration-150 cursor-default"
                    style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = `${color}40`)}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
                    <Icon size={14} style={{ color, flexShrink: 0 }} />
                    <span className="text-xs font-medium" style={{ color: '#526176' }}>{label}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
