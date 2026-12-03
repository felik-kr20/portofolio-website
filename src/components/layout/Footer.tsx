'use client';

import { Linkedin } from 'lucide-react';
import { PersonalInfo } from '@/data/portfolio';
import { trackClick } from '@/hooks/useTracker';

interface FooterProps {
  data: PersonalInfo;
}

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
    <footer style={{ background: '#080E1A', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Brand */}
          <div>
            <a href="#hero" onClick={e => { e.preventDefault(); scrollTo('#hero'); }}
              className="flex items-center gap-2.5 mb-3 w-fit" style={{ textDecoration: 'none' }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #3987FF, #35D6E8)', color: '#fff' }}>
                FK
              </div>
              <span className="font-bold text-base" style={{ color: '#F5F7FA' }}>{data.name}</span>
            </a>
            <p className="text-xs leading-relaxed" style={{ color: '#5A6478' }}>
              IT Support &amp; Technical Support Specialist<br />
              with IT QA Experience.
            </p>
            <div className="flex items-center gap-1.5 mt-3">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981', boxShadow: '0 0 4px #10b981' }} />
              <span className="text-xs font-mono" style={{ color: '#10b981' }}>AVAILABLE FOR HIRE</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#5A6478' }}>
              Navigation
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV.map(({ label, href }) => (
                <a key={href} href={href}
                  onClick={e => { e.preventDefault(); scrollTo(href); }}
                  className="text-sm transition-colors duration-150"
                  style={{ color: '#5A6478', textDecoration: 'none' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#A8B3C5')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: '#5A6478' }}>
              Connect
            </p>
            <div className="flex flex-col gap-2.5">
              <a href="https://www.linkedin.com/in/felik-kriswanto-2139561b6"
                target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('linkedin')}
                className="flex items-center gap-2.5 text-sm transition-colors duration-150"
                style={{ color: '#5A6478', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#3987FF')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
              >
                <Linkedin size={15} />
                LinkedIn
              </a>
              <a href="https://www.instagram.com/felik.kr20"
                target="_blank" rel="noopener noreferrer"
                onClick={() => trackClick('instagram')}
                className="flex items-center gap-2.5 text-sm transition-colors duration-150"
                style={{ color: '#5A6478', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ec4899')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
              >
                <InstagramSVG size={15} />
                @felik.kr20
              </a>
              <a href="mailto:felik103@gmail.com"
                onClick={() => trackClick('email')}
                className="flex items-center gap-2.5 text-sm transition-colors duration-150"
                style={{ color: '#5A6478', textDecoration: 'none' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#35D6E8')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = '#5A6478')}
              >
                <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                felik103@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs" style={{ color: '#5A6478' }}>
            &copy; {year} {data.name}. All rights reserved.
          </p>
          <p className="text-xs font-mono" style={{ color: '#5A6478' }}>
            Based in Bekasi, Indonesia &#183; IT Support &amp; QA Specialist
          </p>
        </div>
      </div>
    </footer>
  );
}
