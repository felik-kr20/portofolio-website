'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Award, GraduationCap, Shield, Lightbulb, Heart, Puzzle, MessageCircle, Users } from 'lucide-react';
import { PersonalInfo } from '@/data/portfolio';

interface AboutProps {
  data: PersonalInfo;
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

const TRAITS = [
  { label: 'Problem Solver',      icon: Puzzle,         color: '#3987FF' },
  { label: 'Detail Oriented',     icon: Shield,         color: '#35D6E8' },
  { label: 'Responsible',         icon: CheckCircle2,   color: '#34d399' },
  { label: 'Adaptable',           icon: Lightbulb,      color: '#f59e0b' },
  { label: 'Good Communication',  icon: MessageCircle,  color: '#a78bfa' },
  { label: 'Team Collaboration',  icon: Users,          color: '#f97316' },
];

const STATS = [
  { value: '4+',  label: 'Years Experience', icon: Briefcase },
  { value: '9+',  label: 'Projects Handled', icon: CheckCircle2 },
  { value: '4',   label: 'Certifications',   icon: Award },
];

export function About({ data }: AboutProps) {
  return (
    <section id="about" className="py-24" style={{ background: '#111C2E' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section label */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
          className="mb-14">
          <motion.p variants={fadeUp} className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>
            // ABOUT_ME
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold" style={{ color: '#F5F7FA' }}>
            Professional Profile
          </motion.h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-[2fr_3fr] gap-14 items-start">

          {/* LEFT — Photo + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Photo */}
            <div className="relative mx-auto lg:mx-0" style={{ width: 'fit-content' }}>
              {/* Accent border */}
              <div className="absolute -inset-px rounded-2xl"
                style={{ background: 'linear-gradient(135deg, rgba(57,135,255,0.6), rgba(53,214,232,0.3))' }} />
              {/* Corner accent */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-xl"
                style={{ background: 'rgba(57,135,255,0.12)', border: '1px solid rgba(57,135,255,0.2)' }} />
              <div className="relative rounded-2xl overflow-hidden" style={{ width: 240, height: 300 }}>
                <Image
                  src="/images/profile.png"
                  alt={data.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              {/* Name tag overlay */}
              <div className="absolute -bottom-5 left-4 right-4 rounded-xl px-4 py-2.5"
                style={{ background: '#17243A', border: '1px solid rgba(57,135,255,0.2)', boxShadow: '0 8px 24px rgba(11,18,32,0.5)' }}>
                <p className="font-bold text-sm" style={{ color: '#F5F7FA' }}>{data.name}</p>
                <p className="text-xs mt-0.5" style={{ color: '#A8B3C5' }}>IT Support & IT QA Specialist</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mt-8">
              {STATS.map(({ value, label, icon: Icon }) => (
                <div key={label}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                  style={{ background: '#17243A', border: '1px solid rgba(57,135,255,0.12)' }}>
                  <Icon size={16} style={{ color: '#3987FF' }} />
                  <span className="text-xl font-bold" style={{ color: '#F5F7FA' }}>{value}</span>
                  <span className="text-xs leading-tight" style={{ color: '#5A6478' }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Education card */}
            <div className="flex items-start gap-3 p-4 rounded-xl"
              style={{ background: '#17243A', border: '1px solid rgba(53,214,232,0.15)' }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(53,214,232,0.1)' }}>
                <GraduationCap size={18} style={{ color: '#35D6E8' }} />
              </div>
              <div>
                <p className="font-bold text-sm" style={{ color: '#F5F7FA' }}>STMIK Nusa Mandiri</p>
                <p className="text-xs mt-0.5" style={{ color: '#A8B3C5' }}>S1 Teknik Informatika — Networking</p>
                <p className="text-xs mt-0.5" style={{ color: '#5A6478' }}>Lulus 2020 &nbsp;·&nbsp; IPK 3.61</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Summary + Traits */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="flex flex-col gap-8"
          >
            {/* Summary */}
            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: '#5A6478' }}>Professional Summary</p>
              <p className="text-base leading-relaxed" style={{ color: '#A8B3C5' }}>
                {data.aboutBio}
              </p>
            </motion.div>

            {/* What I do — 3 highlight pills */}
            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: '#5A6478' }}>Core Focus Areas</p>
              <div className="flex flex-col gap-3">
                {[
                  { title: 'IT Support & Technical Service', desc: 'End-user support, hardware/software troubleshooting, remote assistance, and system configuration.' },
                  { title: 'Software QA & Manual Testing', desc: 'Functional testing, bug identification, bug reporting, retesting, regression testing, and UAT support.' },
                  { title: 'System Implementation & Project PIC', desc: 'Application setup, client training, go-live coordination, and project handling as PIC.' },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex items-start gap-3 p-3.5 rounded-xl"
                    style={{ background: 'rgba(57,135,255,0.05)', border: '1px solid rgba(57,135,255,0.1)' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: '#3987FF' }} />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: '#F5F7FA' }}>{title}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#A8B3C5' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Professional Traits */}
            <motion.div variants={fadeUp}>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3"
                style={{ color: '#5A6478' }}>Professional Traits</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {TRAITS.map(({ label, icon: Icon, color }) => (
                  <div key={label}
                    className="flex items-center gap-2.5 p-3 rounded-xl transition-all duration-150"
                    style={{ background: '#17243A', border: '1px solid rgba(255,255,255,0.05)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = `${color}30`; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.05)'; }}
                  >
                    <Icon size={15} style={{ color, flexShrink: 0 }} />
                    <span className="text-xs font-medium" style={{ color: '#A8B3C5' }}>{label}</span>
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
