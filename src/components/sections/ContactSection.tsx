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
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-label="WhatsApp">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramSVG({ size = 18, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
    <section id="contact" className="py-24" style={{ background: '#0B1220' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — heading + terminal text */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs mb-2" style={{ color: '#35D6E8' }}>// CONTACT</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight" style={{ color: '#F5F7FA' }}>
              Let&apos;s{' '}
              <span style={{
                background: 'linear-gradient(135deg, #3987FF 0%, #35D6E8 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>Connect.</span>
            </h2>
            <p className="text-base leading-relaxed mb-10" style={{ color: '#A8B3C5' }}>
              Open for opportunities in IT Support, Technical Support, and IT QA roles.
              Whether you have a question, a project, or just want to say hi — my inbox is open.
            </p>

            {/* Terminal send message */}
            <div className="rounded-xl p-5 font-mono text-xs"
              style={{ background: '#111C2E', border: '1px solid rgba(57,135,255,0.15)' }}>
              <p style={{ color: '#5A6478' }}>&gt; SEND_MESSAGE</p>
              <p className="mt-2" style={{ color: '#A8B3C5' }}>
                I&apos;m currently{' '}
                <span style={{ color: '#10b981' }}>available</span>
                {' '}for new projects and collaborations.
              </p>
              <p className="mt-2" style={{ color: '#A8B3C5' }}>
                Response time:{' '}
                <span style={{ color: '#35D6E8' }}>within 24 hours</span>
              </p>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="inline-block mt-3"
                style={{ color: '#3987FF' }}
              >▋</motion.span>
            </div>

            {/* Social quick links */}
            <div className="flex gap-3 mt-6">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('linkedin')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{ background: '#111C2E', border: '1px solid rgba(57,135,255,0.2)', color: '#A8B3C5' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.5)'; (e.currentTarget as HTMLElement).style.color = '#3987FF'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.2)'; (e.currentTarget as HTMLElement).style.color = '#A8B3C5'; }}
              >
                <Linkedin size={15} />
                LinkedIn
                <ExternalLink size={12} />
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('instagram')}
                className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
                style={{ background: '#111C2E', border: '1px solid rgba(255,255,255,0.08)', color: '#A8B3C5' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(236,72,153,0.4)'; (e.currentTarget as HTMLElement).style.color = '#ec4899'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLElement).style.color = '#A8B3C5'; }}
              >
                <InstagramSVG size={15} />
                @felik.kr20
                <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>

          {/* RIGHT — Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-3"
          >

            {/* Email */}
            <div className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#111C2E', border: '1px solid rgba(57,135,255,0.12)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.35)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.12)')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(57,135,255,0.1)' }}>
                <Mail size={18} style={{ color: '#3987FF' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#5A6478' }}>Email</p>
                <a href={`mailto:${EMAIL}`} onClick={() => trackClick('email')}
                  className="text-sm font-medium hover:underline truncate block"
                  style={{ color: '#F5F7FA', textDecoration: 'none' }}>
                  {EMAIL}
                </a>
              </div>
              <button onClick={() => copy('email', EMAIL)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0"
                style={{
                  background: copied === 'email' ? 'rgba(16,185,129,0.1)' : 'rgba(57,135,255,0.08)',
                  border: `1px solid ${copied === 'email' ? 'rgba(16,185,129,0.3)' : 'rgba(57,135,255,0.2)'}`,
                  color: copied === 'email' ? '#10b981' : '#5A6478',
                }}>
                {copied === 'email' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* WhatsApp */}
            <div className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#111C2E', border: '1px solid rgba(37,211,102,0.12)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,211,102,0.35)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(37,211,102,0.12)')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(37,211,102,0.12)' }}>
                <WhatsAppSVG size={18} color="#25d366" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#5A6478' }}>WhatsApp</p>
                <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                  onClick={() => trackClick('whatsapp')}
                  className="text-sm font-medium hover:underline"
                  style={{ color: '#F5F7FA', textDecoration: 'none' }}>
                  {WA_DISPLAY}
                </a>
              </div>
              <button onClick={() => copy('whatsapp', WA_DISPLAY)}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0"
                style={{
                  background: copied === 'whatsapp' ? 'rgba(16,185,129,0.1)' : 'rgba(37,211,102,0.08)',
                  border: `1px solid ${copied === 'whatsapp' ? 'rgba(16,185,129,0.3)' : 'rgba(37,211,102,0.2)'}`,
                  color: copied === 'whatsapp' ? '#10b981' : '#5A6478',
                }}>
                {copied === 'whatsapp' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* LinkedIn */}
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
              onClick={() => trackClick('linkedin')}
              className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150 group"
              style={{ background: '#111C2E', border: '1px solid rgba(57,135,255,0.12)', textDecoration: 'none' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.35)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(57,135,255,0.12)')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(57,135,255,0.1)' }}>
                <Linkedin size={18} style={{ color: '#3987FF' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#5A6478' }}>LinkedIn</p>
                <p className="text-sm font-medium" style={{ color: '#F5F7FA' }}>Felik Kriswanto</p>
              </div>
              <ExternalLink size={14} className="shrink-0" style={{ color: '#5A6478' }} />
            </a>

            {/* Instagram */}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"
              onClick={() => trackClick('instagram')}
              className="flex items-center gap-4 p-4 rounded-xl transition-all duration-150 group"
              style={{ background: '#111C2E', border: '1px solid rgba(255,255,255,0.07)', textDecoration: 'none' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(236,72,153,0.3)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(236,72,153,0.1)' }}>
                <InstagramSVG size={18} color="#ec4899" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#5A6478' }}>Instagram</p>
                <p className="text-sm font-medium" style={{ color: '#F5F7FA' }}>@felik.kr20</p>
              </div>
              <ExternalLink size={14} className="shrink-0" style={{ color: '#5A6478' }} />
            </a>

            {/* Address */}
            <div className="flex items-start gap-4 p-4 rounded-xl transition-all duration-150"
              style={{ background: '#111C2E', border: '1px solid rgba(255,255,255,0.07)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(248,113,113,0.2)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.07)')}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'rgba(248,113,113,0.1)' }}>
                <MapPin size={18} style={{ color: '#f87171' }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: '#5A6478' }}>Address</p>
                <p className="text-sm" style={{ color: '#A8B3C5' }}>{ADDRESS}</p>
              </div>
              <button onClick={() => { copy('address', ADDRESS); trackClick('address'); }}
                className="w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0"
                style={{
                  background: copied === 'address' ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.04)',
                  border: `1px solid ${copied === 'address' ? 'rgba(16,185,129,0.3)' : 'rgba(255,255,255,0.1)'}`,
                  color: copied === 'address' ? '#10b981' : '#5A6478',
                }}>
                {copied === 'address' ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>

            {/* CTA WhatsApp */}
            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
              onClick={() => trackClick('whatsapp')}
              className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg mt-2"
              style={{
                background: 'linear-gradient(135deg, #3987FF 0%, #35D6E8 100%)',
                color: '#fff',
                boxShadow: '0 4px 16px rgba(57,135,255,0.3)',
                textDecoration: 'none',
              }}>
              <WhatsAppSVG size={16} color="white" />
              Send a Message
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
