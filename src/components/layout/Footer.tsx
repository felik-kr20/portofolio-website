'use client';

import { Linkedin } from 'lucide-react';
import { PersonalInfo } from '@/data/portfolio';
import { trackClick } from '@/hooks/useTracker';

interface FooterProps { data: PersonalInfo; }

const NAV = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'QA Testing', href: '#qa' },
  { label: 'Contact',    href: '#contact' },
];

function scrollTo(href: string) {
  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: 'smooth' });
}

function InstagramSVG({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ data }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: '#fff', borderTop: '1px solid #E2E8F0' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Brand */}
          <div>
            <a href="#hero" onClick={e => { e.preventDefault(); scrollTo('#hero'); }}
              className="flex items-center gap-2.5 mb-3 w-fit" style={{ textDecoration: 'none' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #2563EB, #38BDF8)', color: '#fff' }}>FK</div>
              <span className="font-bold text-sm" style={{ color: '#17243A' }}>{data.name}</span>
            </a>
            <p className="text-xs leading-relaxed" style={{ color: '#94A3B8' }}>
              IT Support & Technical Support Specialist<br />with IT QA Experience.
            </p>
            <div className="flex items-center gap-1.5 mt-3">
              <span className="w-2 h-2 rounded-full" style={{ background: '#16A34A' }} />
              <span className="text-xs font-semibold" style={{ color: '#16A34A' }}>Available for hire</span>
            </div>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#94A3B8' }}>Navigation</p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV.map(({ label, href }) => (
                <a key={href} href={href} onClick={e => { e.preventDefault(); scrollTo(href); }}
                  className="text-sm transition-colors duration-150"
                  style={{ color: '#526176', textDecoration: 'none' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2563EB')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#526176')}>
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#94A3B8' }}>Connect</p>
            <div className="flex flex-col gap-2.5">
              <a href="https://www.linkedin.com/in/felik-kriswanto-2139561b6" target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('linkedin')}
                className="flex items-center gap-2 text-sm transition-colors duration-150"
                style={{ color: '#526176', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2563EB')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#526176')}>
                <Linkedin size={14} />LinkedIn
              </a>
              <a href="https://www.instagram.com/felik.kr20" target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('instagram')}
                className="flex items-center gap-2 text-sm transition-colors duration-150"
                style={{ color: '#526176', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ec4899')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#526176')}>
                <InstagramSVG size={14} />@felik.kr20
              </a>
              <a href="mailto:felik103@gmail.com" onClick={() => trackClick('email')}
                className="flex items-center gap-2 text-sm transition-colors duration-150"
                style={{ color: '#526176', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#2563EB')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#526176')}>
                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                felik103@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid #F1F5F9' }}>
          <p className="text-xs" style={{ color: '#94A3B8' }}>&copy; {year} {data.name}. All rights reserved.</p>
          <p className="text-xs" style={{ color: '#94A3B8' }}>Based in Bekasi, Indonesia · IT Support & QA Specialist</p>
        </div>
      </div>
    </footer>
  );
}
