'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Download, User, Wrench, Briefcase, FolderOpen,
  TestTube2, Mail, X, Linkedin, ZoomIn, Copy, Check, MapPin,
} from 'lucide-react';
import Image from 'next/image';
import { usePageView, trackClick } from '@/hooks/useTracker';
import { CVEmailModal } from '@/components/ui/CVEmailModal';
import { Footer } from '@/components/layout/Footer';
import { About } from '@/components/sections/About';
import { TechnicalSkills } from '@/components/sections/TechnicalSkills';
import { WorkExperience } from '@/components/sections/WorkExperience';
import { Projects } from '@/components/sections/Projects';
import { QAShowcase } from '@/components/sections/QAShowcase';
import { ContactSection } from '@/components/sections/ContactSection';
import { portfolioData } from '@/data/portfolio';

// ─── Nav menu definition ──────────────────────────────────────────────────────

const NAV_CARDS = [
  { id: 'about',      label: 'About Me',      icon: User,       desc: 'Profil & latar belakang profesional' },
  { id: 'skills',     label: 'Skills',         icon: Wrench,     desc: 'Kemampuan teknis & keahlian' },
  { id: 'experience', label: 'Riwayat Kerja',  icon: Briefcase,  desc: 'Pengalaman & perjalanan karier' },
  { id: 'projects',   label: 'Projects',       icon: FolderOpen, desc: 'Portfolio project yang dikerjakan' },
  { id: 'qa',         label: 'QA Testing',     icon: TestTube2,  desc: 'Workflow & pengalaman manual testing' },
  { id: 'contact',    label: 'Contact',        icon: Mail,       desc: 'Hubungi saya' },
];

// ─── SVG icons ────────────────────────────────────────────────────────────────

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

// ─── Reusable contact modal items ────────────────────────────────────────────

function ContactModalItems({
  copiedKey,
  onCopy,
  onClose,
}: {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {/* Email */}
      <div className="flex items-center gap-3 p-3.5 rounded-xl"
        style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
        <a href="mailto:felik103@gmail.com"
          onClick={() => { onClose(); trackClick('email'); }}
          className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(37,99,235,0.1)' }}>
            <Mail size={18} style={{ color: '#2563EB' }} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#17243A' }}>Email</p>
            <p className="text-xs truncate" style={{ color: '#526176' }}>felik103@gmail.com</p>
          </div>
        </a>
        <button onClick={() => onCopy('felik103@gmail.com', 'email')}
          className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-all"
          style={{ background: copiedKey === 'email' ? 'rgba(22,163,74,0.1)' : '#F1F5F9', color: copiedKey === 'email' ? '#16A34A' : '#94A3B8', border: '1px solid #E2E8F0' }}>
          {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
        </button>
      </div>

      {/* WhatsApp */}
      <div className="flex items-center gap-3 p-3.5 rounded-xl"
        style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
        <a href="https://wa.me/628997671236" target="_blank" rel="noopener noreferrer"
          onClick={() => { onClose(); trackClick('whatsapp'); }}
          className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: '#25d366' }}>
            <WhatsAppIcon size={18} color="white" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#17243A' }}>WhatsApp</p>
            <p className="text-xs" style={{ color: '#526176' }}>+62 899-7671-236</p>
          </div>
        </a>
        <button onClick={() => onCopy('+628997671236', 'wa')}
          className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-all"
          style={{ background: copiedKey === 'wa' ? 'rgba(22,163,74,0.1)' : '#F1F5F9', color: copiedKey === 'wa' ? '#16A34A' : '#94A3B8', border: '1px solid #E2E8F0' }}>
          {copiedKey === 'wa' ? <Check size={13} /> : <Copy size={13} />}
        </button>
      </div>

      {/* Address */}
      <div className="flex items-center gap-3 p-3.5 rounded-xl"
        style={{ border: '1px solid #E2E8F0', background: '#F8FAFF' }}>
        <a href="https://maps.app.goo.gl/uqjJA3jEqLzDSdB88" target="_blank" rel="noopener noreferrer"
          onClick={() => trackClick('address')}
          className="flex items-center gap-3 flex-1 min-w-0" style={{ textDecoration: 'none' }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(220,38,38,0.1)' }}>
            <MapPin size={18} style={{ color: '#DC2626' }} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#17243A' }}>Alamat</p>
            <p className="text-xs" style={{ color: '#526176' }}>Bekasi Timur Regensi, Kota Bekasi 17155</p>
          </div>
        </a>
        <button onClick={() => onCopy('Bekasi Timur Regensi Blok F7 No 15, RT 02 RW 014, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi 17155', 'alamat')}
          className="w-8 h-8 flex items-center justify-center rounded-lg shrink-0 transition-all"
          style={{ background: copiedKey === 'alamat' ? 'rgba(22,163,74,0.1)' : '#F1F5F9', color: copiedKey === 'alamat' ? '#16A34A' : '#94A3B8', border: '1px solid #E2E8F0' }}>
          {copiedKey === 'alamat' ? <Check size={13} /> : <Copy size={13} />}
        </button>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function Home() {
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal]     = useState(false);
  const [showCVModal, setShowCVModal]           = useState(false);
  const [copiedKey, setCopiedKey]               = useState<string | null>(null);
  const [openToWork, setOpenToWork]             = useState(true);
  const [activeSection, setActiveSection]       = useState<string | null>(null);

  usePageView();

  useEffect(() => {
    fetch('/api/settings?key=open_to_opportunities')
      .then(r => r.json())
      .then(d => setOpenToWork(d.value === 'true'))
      .catch(() => {});
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const ids = NAV_CARDS.map(c => c.id);
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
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
      {/* ══════════════════════════════════════════════════════════════════
          HOMEPAGE — Photo left + Nav cards right
      ══════════════════════════════════════════════════════════════════ */}
      <main>

        {/* ── HERO / LANDING ─────────────────────────────────────────────── */}
        <section
          id="hero"
          className="min-h-screen flex items-center overflow-hidden relative"
          style={{ background: 'linear-gradient(150deg, #F5F7FB 0%, #EEF2F9 50%, #E8F0FE 100%)' }}
        >
          {/* Decorative blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, transparent 70%)', transform: 'translate(20%,-20%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)', transform: 'translate(-20%,20%)' }} />

          <div className="relative w-full max-w-6xl mx-auto px-6 lg:px-8 py-12">
            <div className="grid lg:grid-cols-[auto_1fr] gap-10 lg:gap-16 items-center">

              {/* ── LEFT: Profile photo ───────────────────────────────── */}
              <motion.div
                initial={{ opacity: 0, x: -32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-5"
              >
                {/* Photo */}
                <div className="relative group cursor-pointer" onClick={() => setShowPhotoModal(true)}>
                  {/* Soft ring */}
                  <div className="absolute -inset-2 rounded-3xl opacity-60"
                    style={{ background: 'linear-gradient(135deg, rgba(37,99,235,0.2), rgba(56,189,248,0.15))', filter: 'blur(8px)' }} />
                  <div className="relative rounded-3xl overflow-hidden"
                    style={{
                      width: 260, height: 320,
                      border: '2px solid rgba(37,99,235,0.15)',
                      boxShadow: '0 12px 40px rgba(37,99,235,0.1)',
                      background: '#F1F5F9',
                    }}>
                    <Image
                      src="/images/profile.png"
                      alt="Felik Kriswanto"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      style={{ objectPosition: 'center 10%' }}
                      priority
                    />
                    {/* Zoom overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ background: 'rgba(17,36,58,0.2)' }}>
                      <ZoomIn size={28} style={{ color: '#fff' }} />
                    </div>
                  </div>
                </div>

                {/* Name + title */}
                <div className="text-center">
                  <h1 className="text-xl font-bold" style={{ color: '#17243A' }}>Felik Kriswanto</h1>
                  <p className="text-sm mt-1" style={{ color: '#2563EB' }}>IT Support · Technical Support · IT QA</p>
                  {/* Status badge */}
                  <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full"
                    style={{
                      background: openToWork ? 'rgba(22,163,74,0.08)' : 'rgba(100,116,139,0.08)',
                      border: `1px solid ${openToWork ? 'rgba(22,163,74,0.2)' : 'rgba(100,116,139,0.2)'}`,
                    }}>
                    <span className="w-1.5 h-1.5 rounded-full"
                      style={{ background: openToWork ? '#16A34A' : '#94A3B8' }} />
                    <span className="text-xs font-semibold"
                      style={{ color: openToWork ? '#16A34A' : '#94A3B8' }}>
                      {openToWork ? 'Open to Opportunities' : 'Not Available'}
                    </span>
                  </div>
                </div>

                {/* Social + CV */}
                <div className="flex flex-col items-center gap-2.5 w-full" style={{ maxWidth: 220 }}>
                  <button
                    onClick={() => setShowCVModal(true)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                    style={{ background: '#2563EB', color: '#fff', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}
                    onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#1D4ED8')}
                    onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#2563EB')}
                  >
                    <Download size={15} />
                    Download CV
                  </button>
                  <div className="flex gap-3 w-full">
                    <a href="https://www.linkedin.com/in/felik-kriswanto-2139561b6"
                      target="_blank" rel="noopener noreferrer" onClick={() => trackClick('linkedin')}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all duration-150"
                      style={{ background: '#fff', border: '1px solid #E2E8F0', color: '#526176', textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = '#2563EB')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
                      <Linkedin size={13} />LinkedIn
                    </a>
                    <a href="https://www.instagram.com/felik.kr20"
                      target="_blank" rel="noopener noreferrer" onClick={() => trackClick('instagram')}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all duration-150"
                      style={{ background: '#fff', border: '1px solid #E2E8F0', color: '#526176', textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = '#ec4899')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
                      <InstagramIcon size={13} />IG
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* ── RIGHT: Nav cards ──────────────────────────────────── */}
              <div className="flex flex-col gap-3">

                {/* Greeting text */}
                <motion.div
                  initial={{ opacity: 0, y: -16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="mb-2"
                >
                  <p className="text-sm font-semibold uppercase tracking-widest mb-1" style={{ color: '#2563EB' }}>
                    Portfolio
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-bold leading-tight" style={{ color: '#17243A' }}>
                    Selamat Datang di<br />
                    <span style={{
                      background: 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)',
                      WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                    }}>Portfolio Saya.</span>
                  </h2>
                  <p className="text-sm mt-2" style={{ color: '#526176' }}>
                    Pilih kategori di bawah untuk melihat profil lengkap saya.
                  </p>
                </motion.div>

                {/* Nav cards grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {NAV_CARDS.map((card, i) => {
                    const Icon = card.icon;
                    const isActive = activeSection === card.id;
                    return (
                      <motion.button
                        key={card.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 + i * 0.07 }}
                        onClick={() => scrollTo(card.id)}
                        className="flex flex-col items-start gap-2.5 p-4 rounded-2xl text-left transition-all duration-200 group"
                        style={{
                          background: isActive ? 'rgba(37,99,235,0.08)' : '#fff',
                          border: `1px solid ${isActive ? 'rgba(37,99,235,0.3)' : '#E2E8F0'}`,
                          boxShadow: isActive
                            ? '0 4px 16px rgba(37,99,235,0.12)'
                            : '0 1px 4px rgba(0,0,0,0.04)',
                          transform: 'translateY(0)',
                        }}
                        onMouseEnter={e => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.transform = 'translateY(-2px)';
                          el.style.boxShadow = '0 8px 24px rgba(37,99,235,0.1)';
                          el.style.borderColor = 'rgba(37,99,235,0.25)';
                        }}
                        onMouseLeave={e => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.transform = 'translateY(0)';
                          el.style.boxShadow = isActive ? '0 4px 16px rgba(37,99,235,0.12)' : '0 1px 4px rgba(0,0,0,0.04)';
                          el.style.borderColor = isActive ? 'rgba(37,99,235,0.3)' : '#E2E8F0';
                        }}
                      >
                        {/* Icon */}
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200"
                          style={{
                            background: isActive ? '#2563EB' : 'rgba(37,99,235,0.08)',
                          }}>
                          <Icon size={17} style={{ color: isActive ? '#fff' : '#2563EB' }} />
                        </div>
                        {/* Label */}
                        <div>
                          <p className="text-sm font-bold leading-none mb-1"
                            style={{ color: isActive ? '#2563EB' : '#17243A' }}>
                            {card.label}
                          </p>
                          <p className="text-xs leading-tight" style={{ color: '#94A3B8' }}>
                            {card.desc}
                          </p>
                        </div>
                        {/* Active indicator */}
                        {isActive && (
                          <span className="w-2 h-2 rounded-full self-end ml-auto"
                            style={{ background: '#2563EB', flexShrink: 0 }} />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Quick contact */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  onClick={() => setShowContactModal(true)}
                  className="flex items-center justify-center gap-2 py-3 rounded-2xl text-sm font-semibold mt-1 transition-all duration-200 hover:-translate-y-0.5"
                  style={{ background: '#17243A', color: '#fff', boxShadow: '0 4px 14px rgba(23,36,58,0.2)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#1E2D45')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#17243A')}
                >
                  <Mail size={15} />
                  Hubungi Saya Langsung
                </motion.button>

              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════════
            SECTIONS
        ══════════════════════════════════════════════════════════════════ */}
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
            {/* Backdrop */}
            <motion.div key="cb"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 cursor-pointer"
              style={{ background: 'rgba(17,24,39,0.5)', backdropFilter: 'blur(4px)' }}
              onClick={() => setShowContactModal(false)} />

            {/* Mobile: bottom sheet */}
            <motion.div key="cp-mobile"
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed z-50 sm:hidden"
              style={{
                bottom: 0,
                left: 0,
                right: 0,
                width: '100%',
                background: '#fff',
                borderRadius: '20px 20px 0 0',
                boxShadow: '0 -8px 40px rgba(0,0,0,0.15)',
                paddingBottom: 'env(safe-area-inset-bottom, 20px)',
                margin: 0,
              }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full" style={{ background: '#E2E8F0' }} />
              </div>
              {/* Content */}
              <div className="px-5 pb-6 pt-3">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-lg font-bold" style={{ color: '#17243A' }}>Hubungi Saya</h2>
                  <button onClick={() => setShowContactModal(false)}
                    className="w-8 h-8 flex items-center justify-center rounded-full"
                    style={{ background: '#F1F5F9', color: '#94A3B8' }}>
                    <X size={16} />
                  </button>
                </div>
                <p className="text-sm mb-4" style={{ color: '#526176' }}>Pilih cara yang paling nyaman.</p>
                <ContactModalItems
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                  onClose={() => setShowContactModal(false)}
                />
              </div>
            </motion.div>

            {/* Desktop: centered modal */}
            <motion.div key="cp-desktop"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 z-50 hidden sm:flex items-center justify-center px-4 pointer-events-none"
            >
              <div className="relative w-full max-w-sm rounded-2xl p-6 pointer-events-auto"
                style={{ background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.15)', border: '1px solid #E2E8F0' }}>
                <button onClick={() => setShowContactModal(false)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 transition-colors"
                  style={{ color: '#94A3B8' }}><X size={16} /></button>
                <h2 className="text-lg font-bold mb-1" style={{ color: '#17243A' }}>Hubungi Saya</h2>
                <p className="text-sm mb-5" style={{ color: '#526176' }}>Pilih cara yang paling nyaman.</p>
                <ContactModalItems
                  copiedKey={copiedKey}
                  onCopy={handleCopy}
                  onClose={() => setShowContactModal(false)}
                />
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
              style={{ background: 'rgba(17,24,39,0.85)', backdropFilter: 'blur(12px)' }}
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
