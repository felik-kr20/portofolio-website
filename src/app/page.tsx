'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download, Briefcase, CheckCircle,
  Mail, X, Linkedin, ZoomIn,
  Copy, Check, MapPin, ArrowUpRight,
} from 'lucide-react';
import Image from 'next/image';
import { usePageView, trackClick } from '@/hooks/useTracker';
import { CVEmailModal } from '@/components/ui/CVEmailModal';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { About } from '@/components/sections/About';
import { TechnicalSkills } from '@/components/sections/TechnicalSkills';
import { WorkExperience } from '@/components/sections/WorkExperience';
import { Projects } from '@/components/sections/Projects';
import { QAShowcase } from '@/components/sections/QAShowcase';
import { ContactSection } from '@/components/sections/ContactSection';
import { portfolioData } from '@/data/portfolio';

// ─── Animation variants ───────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

// ─── SVG Icons ───────────────────────────────────────────────────────────────

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20, color }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color ?? 'currentColor'}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.524 5.849L.057 23.5l5.805-1.521A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.65-.494-5.178-1.362l-.372-.22-3.444.903.921-3.355-.242-.386A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

// ─── Homepage ─────────────────────────────────────────────────────────────────

export default function Home() {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [showCVModal, setShowCVModal] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openToWork, setOpenToWork] = useState(true);

  usePageView();

  useEffect(() => {
    fetch('/api/settings?key=open_to_opportunities')
      .then(r => r.json())
      .then(d => setOpenToWork(d.value === 'true'))
      .catch(() => {});
  }, []);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <Navigation />
      <main className="pt-16">

        {/* ════════════════════════════════════════════════════════════════
            HERO — Two-column terminal/editorial layout
        ════════════════════════════════════════════════════════════════ */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center overflow-hidden"
          style={{ background: '#0B1220' }}
        >
          {/* Dot-grid background */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(57,135,255,0.10) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" aria-hidden="true"
            style={{ background: 'linear-gradient(to bottom, transparent, #0B1220)' }}
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-0">
            <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen lg:min-h-0 lg:py-32">

              {/* ── LEFT COLUMN ── */}
              <div className="flex flex-col">

                {/* Terminal init lines */}
                <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}
                  className="mb-6 font-mono text-xs space-y-0.5"
                  style={{ color: '#5A6478' }}
                >
                  <p>&gt; INITIALIZING_PORTFOLIO.EXE</p>
                  <p style={{ color: '#35D6E8' }}>&gt; STATUS: <span style={{ color: '#10b981' }}>ONLINE</span></p>
                </motion.div>

                {/* Headline */}
                <motion.h1 custom={1} initial="hidden" animate="visible" variants={fadeUp}
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
                  style={{ color: '#F5F7FA' }}
                >
                  Turning Technical{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #3987FF 0%, #35D6E8 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    Challenges
                  </span>{' '}
                  into Reliable{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #3987FF 0%, #35D6E8 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>
                    Digital Solutions.
                  </span>
                </motion.h1>

                {/* Description */}
                <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp}
                  className="text-base leading-relaxed mb-8 max-w-lg"
                  style={{ color: '#A8B3C5' }}
                >
                  An IT professional with over 4 years of experience in technical support,
                  troubleshooting, system implementation, software testing, quality assurance,
                  and project handling.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex flex-wrap gap-3 mb-10"
                >
                  <button
                    onClick={() => scrollTo('projects')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
                    style={{
                      background: 'linear-gradient(135deg, #3987FF 0%, #2563eb 100%)',
                      boxShadow: '0 4px 16px rgba(57,135,255,0.35)',
                    }}
                  >
                    <span>EXPLORE MY WORK</span>
                    <ArrowUpRight size={15} />
                  </button>
                  <button
                    onClick={() => setShowCVModal(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                    style={{
                      color: '#F5F7FA',
                      border: '1.5px solid rgba(57,135,255,0.4)',
                      background: 'rgba(57,135,255,0.06)',
                    }}
                  >
                    <Download size={15} />
                    <span>DOWNLOAD CV</span>
                  </button>
                </motion.div>

                {/* Stats row */}
                <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex gap-8 mb-10"
                >
                  {[
                    { icon: Briefcase, value: '4+', label: 'Years Experience' },
                    { icon: CheckCircle, value: '9+', label: 'Projects Handled' },
                  ].map(({ icon: Icon, value, label }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(57,135,255,0.1)', border: '1px solid rgba(57,135,255,0.2)' }}>
                        <Icon size={16} style={{ color: '#3987FF' }} />
                      </div>
                      <div>
                        <p className="text-xl font-bold leading-none mb-0.5" style={{ color: '#F5F7FA' }}>{value}</p>
                        <p className="text-xs" style={{ color: '#5A6478' }}>{label}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* Social + scroll hint */}
                <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex items-center gap-6"
                >
                  <a href="https://www.linkedin.com/in/felik-kriswanto-2139561b6"
                    target="_blank" rel="noopener noreferrer"
                    onClick={() => trackClick('linkedin')}
                    className="flex items-center gap-1.5 text-sm transition-colors duration-150"
                    style={{ color: '#5A6478', textDecoration: 'none' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#3987FF')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
                  >
                    <Linkedin size={14} />
                    LinkedIn
                  </a>
                  <a href="https://www.instagram.com/felik.kr20"
                    target="_blank" rel="noopener noreferrer"
                    onClick={() => trackClick('instagram')}
                    className="flex items-center gap-1.5 text-sm transition-colors duration-150"
                    style={{ color: '#5A6478', textDecoration: 'none' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ec4899')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
                  >
                    <InstagramIcon size={14} />
                    @felik.kr20
                  </a>
                  <span className="ml-auto font-mono text-xs cursor-pointer transition-colors duration-150"
                    style={{ color: '#5A6478' }}
                    onClick={() => scrollTo('about')}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#35D6E8')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
                  >
                    &gt; SCROLL_TO_EXPLORE ↓
                  </span>
                </motion.div>
              </div>

              {/* ── RIGHT COLUMN — Photo + Info Card ── */}
              <motion.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
                className="hidden lg:flex items-center justify-center gap-6"
              >
                {/* Profile photo */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-px rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(57,135,255,0.5), rgba(53,214,232,0.3))' }}
                  />
                  <div
                    className="relative rounded-2xl overflow-hidden cursor-pointer group"
                    style={{ width: 260, height: 320 }}
                    onClick={() => setShowPhotoModal(true)}
                  >
                    <Image
                      src="/images/profile.png"
                      alt="Felik Kriswanto"
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: 'rgba(11,18,32,0.4)' }}>
                      <ZoomIn size={28} style={{ color: '#fff' }} />
                    </div>
                  </div>
                </div>

                {/* Terminal info card */}
                <div className="rounded-xl p-5 font-mono text-xs flex flex-col gap-4 w-48 shrink-0"
                  style={{
                    background: '#111C2E',
                    border: '1px solid rgba(57,135,255,0.18)',
                    boxShadow: '0 8px 32px rgba(11,18,32,0.5)',
                  }}
                >
                  {[
                    { label: '> WHO_AM_I', value: 'Felik Kriswanto' },
                    { label: '> ROLE', value: 'IT Support\nIT QA Specialist' },
                    { label: '> LOCATION', value: 'Bekasi, Indonesia' },
                    { label: '> EXPERIENCE', value: '4+ Years' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p style={{ color: '#5A6478' }}>{label}</p>
                      {value.split('\n').map((line, i) => (
                        <p key={i} className="mt-0.5" style={{ color: '#F5F7FA' }}>{line}</p>
                      ))}
                    </div>
                  ))}
                  {/* Availability badge */}
                  <div>
                    <p style={{ color: '#5A6478' }}>&gt; AVAILABILITY</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full"
                        style={{
                          background: openToWork ? '#10b981' : '#94a3b8',
                          boxShadow: openToWork ? '0 0 4px #10b981' : 'none',
                        }}
                      />
                      <span style={{ color: openToWork ? '#10b981' : '#94a3b8' }}>
                        {openToWork ? 'Open for new projects' : 'Not available'}
                      </span>
                    </div>
                  </div>
                  {/* Blinking cursor */}
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    style={{ color: '#35D6E8', display: 'block' }}
                  >▋</motion.span>
                </div>
              </motion.div>

              {/* Mobile: compact photo + badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="lg:hidden flex flex-col items-center gap-4 -mt-4"
              >
                <div className="relative">
                  <div className="absolute -inset-px rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(57,135,255,0.5), rgba(53,214,232,0.3))' }}
                  />
                  <div className="relative rounded-2xl overflow-hidden" style={{ width: 160, height: 200 }}
                    onClick={() => setShowPhotoModal(true)}>
                    <Image src="/images/profile.png" alt="Felik Kriswanto" fill
                      className="object-cover object-top" priority />
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs"
                  style={{
                    background: openToWork ? 'rgba(16,185,129,0.1)' : 'rgba(100,116,139,0.1)',
                    border: `1px solid ${openToWork ? 'rgba(16,185,129,0.3)' : 'rgba(100,116,139,0.3)'}`,
                    color: openToWork ? '#10b981' : '#94a3b8',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full"
                    style={{ background: openToWork ? '#10b981' : '#94a3b8' }} />
                  {openToWork ? 'Open to Opportunities' : 'Not Available'}
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ── SECTIONS ──────────────────────────────────────────────────────── */}
        <About data={portfolioData.personal} />
        <TechnicalSkills data={portfolioData.skillCategories} />
        <WorkExperience data={portfolioData.experiences} />
        <Projects data={portfolioData.projects} />
        <QAShowcase />
        <ContactSection />
        <Footer data={portfolioData.personal} />

      </main>

      {/* ══════════════════════════════════════════════════════════════════════
          CV MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      <CVEmailModal isOpen={showCVModal} onClose={() => setShowCVModal(false)} />

      {/* ══════════════════════════════════════════════════════════════════════
          CONTACT MODAL
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showContactModal && (
          <>
            <motion.div key="contact-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 cursor-pointer"
              style={{ background: 'rgba(5,8,20,0.75)', backdropFilter: 'blur(6px)' }}
              onClick={() => setShowContactModal(false)}
            />
            <motion.div key="contact-panel"
              initial={{ opacity: 0, scale: 0.93, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none"
            >
              <div className="relative w-full max-w-sm rounded-2xl p-6 pointer-events-auto"
                style={{ background: 'white', boxShadow: '0 24px 60px rgba(0,0,0,0.4)' }}>
                <button onClick={() => setShowContactModal(false)}
                  className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 rounded-full hover:bg-slate-100 transition-colors"
                  style={{ color: '#94a3b8' }} aria-label="Close">
                  <X size={18} />
                </button>
                <h2 className="text-lg font-bold mb-1" style={{ color: '#0f172a' }}>Contact Me</h2>
                <p className="text-sm mb-5" style={{ color: '#94a3b8' }}>Choose the most convenient way to reach me.</p>

                <div className="flex flex-col gap-3">
                  {/* EMAIL */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1.5px solid #e2e8f0', background: '#f8fafc' }}>
                    <a href="mailto:felik103@gmail.com"
                      onClick={() => { setShowContactModal(false); trackClick('email'); }}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(79,70,229,0.1)' }}>
                        <Mail size={17} style={{ color: '#4f46e5' }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#0f172a' }}>Email</p>
                        <p className="text-xs truncate" style={{ color: '#64748b' }}>felik103@gmail.com</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('felik103@gmail.com', 'email')}
                      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all"
                      style={{
                        background: copiedKey === 'email' ? 'rgba(34,197,94,0.12)' : 'rgba(79,70,229,0.08)',
                        border: `1px solid ${copiedKey === 'email' ? 'rgba(34,197,94,0.3)' : 'rgba(79,70,229,0.2)'}`,
                        color: copiedKey === 'email' ? '#22c55e' : '#4f46e5',
                      }}>
                      {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>

                  {/* WHATSAPP */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1.5px solid #e2e8f0', background: '#f8fafc' }}>
                    <a href="https://wa.me/628997671236" target="_blank" rel="noopener noreferrer"
                      onClick={() => { setShowContactModal(false); trackClick('whatsapp'); }}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: '#25d366' }}>
                        <WhatsAppIcon size={17} color="white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#0f172a' }}>WhatsApp</p>
                        <p className="text-xs" style={{ color: '#64748b' }}>+62 899-7671-236</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('+628997671236', 'wa')}
                      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all"
                      style={{
                        background: copiedKey === 'wa' ? 'rgba(34,197,94,0.12)' : 'rgba(37,211,102,0.1)',
                        border: `1px solid ${copiedKey === 'wa' ? 'rgba(34,197,94,0.3)' : 'rgba(37,211,102,0.25)'}`,
                        color: copiedKey === 'wa' ? '#22c55e' : '#25d366',
                      }}>
                      {copiedKey === 'wa' ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>

                  {/* ADDRESS */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1.5px solid #e2e8f0', background: '#f8fafc' }}>
                    <a href="https://maps.app.goo.gl/uqjJA3jEqLzDSdB88" target="_blank" rel="noopener noreferrer"
                      onClick={() => trackClick('address')}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(239,68,68,0.1)' }}>
                        <MapPin size={17} style={{ color: '#ef4444' }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#0f172a' }}>Address</p>
                        <p className="text-xs" style={{ color: '#64748b' }}>Bekasi Timur Regensi, Kota Bekasi 17155</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('Bekasi Timur Regensi Blok F7 No 15, RT 02 RW 014, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi 17155', 'alamat')}
                      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg transition-all"
                      style={{
                        background: copiedKey === 'alamat' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.08)',
                        border: `1px solid ${copiedKey === 'alamat' ? 'rgba(34,197,94,0.3)' : 'rgba(239,68,68,0.2)'}`,
                        color: copiedKey === 'alamat' ? '#22c55e' : '#ef4444',
                      }}>
                      {copiedKey === 'alamat' ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ══════════════════════════════════════════════════════════════════════
          PHOTO LIGHTBOX
      ══════════════════════════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showPhotoModal && (
          <>
            <motion.div key="photo-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 cursor-pointer"
              style={{ background: 'rgba(5,8,20,0.93)', backdropFilter: 'blur(16px)' }}
              onClick={() => setShowPhotoModal(false)}
            />
            <motion.div key="photo-panel"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.88 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none"
            >
              <div className="relative pointer-events-auto">
                <button onClick={() => setShowPhotoModal(false)}
                  className="absolute -top-4 -right-4 z-10 flex items-center justify-center w-9 h-9 rounded-full transition-colors"
                  style={{ background: 'rgba(57,135,255,0.15)', border: '1px solid rgba(57,135,255,0.3)', color: '#3987FF' }}>
                  <X size={18} />
                </button>
                <div className="rounded-2xl overflow-hidden"
                  style={{ boxShadow: '0 0 60px rgba(57,135,255,0.2), 0 0 0 1.5px rgba(57,135,255,0.4)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/profile.png" alt="Felik Kriswanto"
                    style={{ display: 'block', maxWidth: '85vw', maxHeight: '82vh', width: 'auto', height: 'auto' }} />
                </div>
                <p className="text-center mt-3 text-sm" style={{ color: '#94a3b8' }}>
                  Felik Kriswanto — IT Support & IT QA Specialist
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
