'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ArrowRight, Briefcase, CheckCircle2, Mail, X, Linkedin, ZoomIn, Copy, Check, MapPin } from 'lucide-react';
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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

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

function WhatsAppIcon({ size = 18, color }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color ?? 'currentColor'}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.524 5.849L.057 23.5l5.805-1.521A11.93 11.93 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.65-.494-5.178-1.362l-.372-.22-3.444.903.921-3.355-.242-.386A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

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

        {/* ══ HERO ══════════════════════════════════════════════════════════ */}
        <section id="hero" className="relative overflow-hidden min-h-[calc(100vh-64px)] flex items-center"
          style={{ background: 'linear-gradient(160deg, #F5F7FB 0%, #EEF2F9 60%, #E8F0FE 100%)' }}>

          {/* Subtle decorative circles */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

          <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8 py-6 lg:py-10">
            <div className="grid lg:grid-cols-[55%_45%] gap-10 items-center">

              {/* LEFT */}
              <div className="flex flex-col items-start">

                {/* Headline */}
                <motion.h1 custom={0} initial="hidden" animate="visible" variants={fadeUp}
                  className="text-4xl sm:text-5xl font-bold leading-[1.15] mb-4"
                  style={{ color: '#17243A' }}>
                  Turning Technical{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>Challenges</span>{' '}
                  into Reliable{' '}
                  <span style={{
                    background: 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                  }}>Digital Solutions.</span>
                </motion.h1>

                {/* Title */}
                <motion.p custom={1} initial="hidden" animate="visible" variants={fadeUp}
                  className="text-base font-semibold mb-2" style={{ color: '#2563EB' }}>
                  IT Support · Technical Support · IT QA Specialist
                </motion.p>

                {/* Description */}
                <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp}
                  className="text-base leading-relaxed mb-6 max-w-lg" style={{ color: '#526176' }}>
                  An IT professional with over 4 years of experience in technical support,
                  troubleshooting, system implementation, software testing, quality assurance,
                  and project handling.
                </motion.p>

                {/* Stats */}
                <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex gap-6 mb-6">
                  {[
                    { icon: Briefcase, value: '4+', label: 'Years Experience' },
                    { icon: CheckCircle2, value: '9+', label: 'Projects Handled' },
                  ].map(({ icon: Icon, value, label }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(37,99,235,0.08)', border: '1px solid rgba(37,99,235,0.15)' }}>
                        <Icon size={16} style={{ color: '#2563EB' }} />
                      </div>
                      <div>
                        <p className="text-xl font-bold leading-none" style={{ color: '#17243A' }}>{value}</p>
                        <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{label}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>

                {/* CTA Buttons */}
                <motion.div custom={4} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex flex-wrap gap-3 mb-6">
                  <button onClick={() => scrollTo('projects')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                    style={{ background: '#2563EB', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#1D4ED8')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#2563EB')}>
                    <ArrowRight size={15} />
                    Explore My Work
                  </button>
                  <button onClick={() => setShowCVModal(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-95"
                    style={{ color: '#2563EB', border: '1.5px solid #2563EB', background: 'white' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = 'rgba(37,99,235,0.05)')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = 'white')}>
                    <Download size={15} />
                    Download CV
                  </button>
                </motion.div>

                {/* Social links */}
                <motion.div custom={5} initial="hidden" animate="visible" variants={fadeUp}
                  className="flex items-center gap-5">
                  <a href="https://www.linkedin.com/in/felik-kriswanto-2139561b6"
                    target="_blank" rel="noopener noreferrer" onClick={() => trackClick('linkedin')}
                    className="flex items-center gap-1.5 text-sm transition-colors duration-150"
                    style={{ color: '#94A3B8', textDecoration: 'none' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2563EB')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#94A3B8')}>
                    <Linkedin size={14} />LinkedIn
                  </a>
                  <a href="https://www.instagram.com/felik.kr20"
                    target="_blank" rel="noopener noreferrer" onClick={() => trackClick('instagram')}
                    className="flex items-center gap-1.5 text-sm transition-colors duration-150"
                    style={{ color: '#94A3B8', textDecoration: 'none' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ec4899')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#94A3B8')}>
                    <InstagramIcon size={14} />@felik.kr20
                  </a>
                </motion.div>

              </div>

              {/* RIGHT — Photo + Info Card */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
                className="hidden lg:flex items-center justify-center gap-6"
              >
                {/* Photo frame */}
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.25), rgba(56,189,248,0.15))' }} />
                  <div className="relative rounded-2xl overflow-hidden bg-slate-100 cursor-pointer group"
                    style={{ width: 220, height: 280, boxShadow: '0 8px 32px rgba(37,99,235,0.1)' }}
                    onClick={() => setShowPhotoModal(true)}>
                    <Image src="/images/profile.png" alt="Felik Kriswanto" fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: 'center 10%' }} priority />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(17,36,58,0.2)' }}>
                      <ZoomIn size={24} style={{ color: '#fff' }} />
                    </div>
                  </div>
                </div>

                {/* Info card */}
                <div className="rounded-2xl p-5 flex flex-col gap-3.5"
                  style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', width: 180, flexShrink: 0 }}>
                  {[
                    { label: 'Name', value: 'Felik Kriswanto' },
                    { label: 'Role', value: 'IT Support\nIT QA Specialist' },
                    { label: 'Location', value: 'Bekasi, Indonesia' },
                    { label: 'Experience', value: '4+ Years' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <p className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: '#94A3B8' }}>{label}</p>
                      {value.split('\n').map((line, i) => (
                        <p key={i} className="text-sm font-medium" style={{ color: '#17243A' }}>{line}</p>
                      ))}
                    </div>
                  ))}
                  {/* Availability */}
                  <div className="pt-2" style={{ borderTop: '1px solid #E2E8F0' }}>
                    <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#94A3B8' }}>Status</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full"
                        style={{ background: openToWork ? '#16A34A' : '#94A3B8' }} />
                      <span className="text-xs font-semibold"
                        style={{ color: openToWork ? '#16A34A' : '#94A3B8' }}>
                        {openToWork ? 'Open for hire' : 'Not available'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Mobile photo */}
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:hidden flex justify-center -mt-6">
                <div className="relative">
                  <div className="absolute -inset-0.5 rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.3), rgba(56,189,248,0.2))' }} />
                  <div className="relative rounded-2xl overflow-hidden bg-white" style={{ width: 160, height: 200 }}>
                    <Image src="/images/profile.png" alt="Felik Kriswanto" fill
                      className="object-cover object-top" priority />
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ══ SECTIONS ══════════════════════════════════════════════════════ */}
        <About data={portfolioData.personal} />
        <TechnicalSkills data={portfolioData.skillCategories} />
        <WorkExperience data={portfolioData.experiences} />
        <Projects data={portfolioData.projects} />
        <QAShowcase />
        <ContactSection />
        <Footer data={portfolioData.personal} />

      </main>

      {/* ══ CV MODAL ══════════════════════════════════════════════════════ */}
      <CVEmailModal isOpen={showCVModal} onClose={() => setShowCVModal(false)} />

      {/* ══ CONTACT MODAL ═════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showContactModal && (
          <>
            <motion.div key="cb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 cursor-pointer"
              style={{ background: 'rgba(17,24,39,0.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setShowContactModal(false)} />
            <motion.div key="cp"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none"
            >
              <div className="relative w-full max-w-sm rounded-2xl p-6 pointer-events-auto"
                style={{ background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid #E2E8F0' }}>
                <button onClick={() => setShowContactModal(false)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                  style={{ color: '#94A3B8' }}><X size={16} /></button>
                <h2 className="text-lg font-bold mb-1" style={{ color: '#17243A' }}>Hubungi Saya</h2>
                <p className="text-sm mb-5" style={{ color: '#526176' }}>Pilih cara yang paling nyaman.</p>

                <div className="flex flex-col gap-2.5">
                  {/* Email */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
                    <a href="mailto:felik103@gmail.com"
                      onClick={() => { setShowContactModal(false); trackClick('email'); }}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(37,99,235,0.08)' }}>
                        <Mail size={16} style={{ color: '#2563EB' }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#17243A' }}>Email</p>
                        <p className="text-xs truncate" style={{ color: '#526176' }}>felik103@gmail.com</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('felik103@gmail.com', 'email')}
                      className="w-7 h-7 flex items-center justify-center rounded-lg transition-all"
                      style={{ background: copiedKey === 'email' ? 'rgba(22,163,74,0.1)' : 'rgba(37,99,235,0.08)', color: copiedKey === 'email' ? '#16A34A' : '#2563EB', border: '1px solid currentColor', opacity: 0.5 }}>
                      {copiedKey === 'email' ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                  {/* WhatsApp */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
                    <a href="https://wa.me/628997671236" target="_blank" rel="noopener noreferrer"
                      onClick={() => { setShowContactModal(false); trackClick('whatsapp'); }}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: '#25d366' }}>
                        <WhatsAppIcon size={16} color="white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#17243A' }}>WhatsApp</p>
                        <p className="text-xs" style={{ color: '#526176' }}>+62 899-7671-236</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('+628997671236', 'wa')}
                      className="w-7 h-7 flex items-center justify-center rounded-lg transition-all"
                      style={{ background: copiedKey === 'wa' ? 'rgba(22,163,74,0.1)' : 'rgba(37,211,102,0.1)', color: copiedKey === 'wa' ? '#16A34A' : '#25d366', border: '1px solid currentColor', opacity: 0.5 }}>
                      {copiedKey === 'wa' ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                  {/* Address */}
                  <div className="flex items-center gap-3 p-3.5 rounded-xl"
                    style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
                    <a href="https://maps.app.goo.gl/uqjJA3jEqLzDSdB88" target="_blank" rel="noopener noreferrer"
                      onClick={() => trackClick('address')}
                      className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: 'rgba(220,38,38,0.08)' }}>
                        <MapPin size={16} style={{ color: '#DC2626' }} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: '#17243A' }}>Alamat</p>
                        <p className="text-xs" style={{ color: '#526176' }}>Bekasi Timur Regensi, Kota Bekasi 17155</p>
                      </div>
                    </a>
                    <button onClick={() => handleCopy('Bekasi Timur Regensi Blok F7 No 15, RT 02 RW 014, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi 17155', 'alamat')}
                      className="w-7 h-7 flex items-center justify-center rounded-lg transition-all"
                      style={{ background: copiedKey === 'alamat' ? 'rgba(22,163,74,0.1)' : 'rgba(220,38,38,0.08)', color: copiedKey === 'alamat' ? '#16A34A' : '#DC2626', border: '1px solid currentColor', opacity: 0.5 }}>
                      {copiedKey === 'alamat' ? <Check size={12} /> : <Copy size={12} />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ══ PHOTO LIGHTBOX ════════════════════════════════════════════════ */}
      <AnimatePresence>
        {showPhotoModal && (
          <>
            <motion.div key="pb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 cursor-pointer"
              style={{ background: 'rgba(17,24,39,0.8)', backdropFilter: 'blur(12px)' }}
              onClick={() => setShowPhotoModal(false)} />
            <motion.div key="pp"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none">
              <div className="relative pointer-events-auto">
                <button onClick={() => setShowPhotoModal(false)}
                  className="absolute -top-4 -right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full"
                  style={{ background: '#fff', border: '1px solid #E2E8F0', color: '#526176' }}>
                  <X size={16} />
                </button>
                <div className="rounded-2xl overflow-hidden" style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/images/profile.png" alt="Felik Kriswanto"
                    style={{ display: 'block', maxWidth: '85vw', maxHeight: '82vh', width: 'auto', height: 'auto' }} />
                </div>
                <p className="text-center mt-3 text-sm" style={{ color: '#94A3B8' }}>Felik Kriswanto — IT Support & IT QA Specialist</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
