'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, ExternalLink, Check, Copy, Linkedin } from 'lucide-react';
import { trackClick } from '@/hooks/useTracker';

const EMAIL = 'felik103@gmail.com';
const WA_DISPLAY = '+62 899-7671-236';
const WA_URL = 'https://wa.me/628997671236';
const LINKEDIN_URL = 'https://www.linkedin.com/in/felik-kriswanto-2139561b6';
const INSTAGRAM_URL = 'https://www.instagram.com/felik.kr20';
const ADDRESS = 'Bekasi Timur Regensi Blok F7 No 15, RT 02 RW 014, Kel. Cimuning, Kec. Mustika Jaya, Kota Bekasi 17155';

type CopyKey = 'email' | 'whatsapp' | 'address';

function WhatsAppSVG({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramSVG({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill={color} stroke="none" />
    </svg>
  );
}

export function ContactSection() {
  const [copied, setCopied] = useState<CopyKey | null>(null);

  const copy = (key: CopyKey, text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  return (
    <section id="contact" className="py-24" style={{ background: '#F5F7FB' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: '#2563EB' }}>Contact</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight" style={{ color: '#17243A' }}>
              Let&apos;s{' '}
              <span style={{ background: 'linear-gradient(135deg, #2563EB, #38BDF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Connect.
              </span>
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#526176' }}>
              Open for opportunities in IT Support, Technical Support, and IT QA roles.
              Whether you have a question, a project, or just want to say hi — my inbox is open.
            </p>

            {/* Availability card */}
            <div className="rounded-2xl p-5 mb-6"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#16A34A' }} />
                <p className="text-sm font-bold" style={{ color: '#16A34A' }}>Open to Opportunities</p>
              </div>
              <p className="text-sm" style={{ color: '#526176' }}>
                Currently seeking full-time roles in IT Support, Technical Support, and IT QA.
                Available for immediate start.
              </p>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('linkedin')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{ background: '#fff', border: '1px solid #E2E8F0', color: '#526176', textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#2563EB'; (e.currentTarget as HTMLElement).style.color = '#2563EB'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0'; (e.currentTarget as HTMLElement).style.color = '#526176'; }}>
                <Linkedin size={15} />LinkedIn<ExternalLink size={12} />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('instagram')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{ background: '#fff', border: '1px solid #E2E8F0', color: '#526176', textDecoration: 'none', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = '#ec4899'; (e.currentTarget as HTMLElement).style.color = '#ec4899'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0'; (e.currentTarget as HTMLElement).style.color = '#526176'; }}>
                <InstagramSVG size={15} color="currentColor" />@felik.kr20<ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Contact cards */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-3">

            {/* Email */}
            <div className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.3)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,99,235,0.08)' }}>
                <Mail size={18} style={{ color: '#2563EB' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>Email</p>
                <a href={`mailto:${EMAIL}`} onClick={() => trackClick('email')}
                  className="text-sm font-medium hover:underline truncate block"
                  style={{ color: '#17243A', textDecoration: 'none' }}>{EMAIL}</a>
              </div>
              <button onClick={() => copy('email', EMAIL)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0"
                style={{ background: copied === 'email' ? 'rgba(22,163,74,0.1)' : '#F5F7FB', border: '1px solid #E2E8F0', color: copied === 'email' ? '#16A34A' : '#94A3B8' }}>
                {copied === 'email' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,211,102,0.4)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: '#25d366' }}>
                <WhatsAppSVG size={18} color="white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>WhatsApp</p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('whatsapp')}
                  className="text-sm font-medium hover:underline"
                  style={{ color: '#17243A', textDecoration: 'none' }}>{WA_DISPLAY}</a>
              </div>
              <button onClick={() => copy('whatsapp', WA_DISPLAY)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0"
                style={{ background: copied === 'whatsapp' ? 'rgba(22,163,74,0.1)' : '#F5F7FB', border: '1px solid #E2E8F0', color: copied === 'whatsapp' ? '#16A34A' : '#94A3B8' }}>
                {copied === 'whatsapp' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* LinkedIn */}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('linkedin')}
              className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', textDecoration: 'none' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,99,235,0.3)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,99,235,0.08)' }}>
                <Linkedin size={18} style={{ color: '#2563EB' }} />
              </div>
              <div className="flex-1"><p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>LinkedIn</p>
                <p className="text-sm font-medium" style={{ color: '#17243A' }}>Felik Kriswanto</p></div>
              <ExternalLink size={14} style={{ color: '#94A3B8' }} />
            </a>

            {/* Instagram */}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('instagram')}
              className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', textDecoration: 'none' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(236,72,153,0.3)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(236,72,153,0.08)' }}>
                <InstagramSVG size={18} color="#ec4899" />
              </div>
              <div className="flex-1"><p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#94A3B8' }}>Instagram</p>
                <p className="text-sm font-medium" style={{ color: '#17243A' }}>@felik.kr20</p></div>
              <ExternalLink size={14} style={{ color: '#94A3B8' }} />
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#fff', border: '1px solid #E2E8F0', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(220,38,38,0.2)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = '#E2E8F0')}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(220,38,38,0.08)' }}>
                <MapPin size={18} style={{ color: '#DC2626' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#94A3B8' }}>Address</p>
                <p className="text-sm" style={{ color: '#17243A' }}>{ADDRESS}</p>
              </div>
              <button onClick={() => { copy('address', ADDRESS); trackClick('address'); }}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0 mt-0.5"
                style={{ background: copied === 'address' ? 'rgba(22,163,74,0.1)' : '#F5F7FB', border: '1px solid #E2E8F0', color: copied === 'address' ? '#16A34A' : '#94A3B8' }}>
                {copied === 'address' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* CTA */}
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" onClick={() => trackClick('whatsapp')}
              className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold mt-1 transition-all duration-200 hover:-translate-y-0.5"
              style={{ background: '#2563EB', color: '#fff', textDecoration: 'none', boxShadow: '0 4px 14px rgba(37,99,235,0.3)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.background = '#1D4ED8')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = '#2563EB')}>
              <WhatsAppSVG size={16} color="white" />Send a Message
            </a>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
