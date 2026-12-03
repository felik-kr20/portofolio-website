'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';

const NAV_LINKS = [
  { label: 'ABOUT',      href: '#about' },
  { label: 'SKILLS',     href: '#skills' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'PROJECTS',   href: '#projects' },
  { label: 'QA',         href: '#qa' },
  { label: 'CONTACT',    href: '#contact' },
] as const;

const SECTION_IDS = NAV_LINKS.map(l => l.href.slice(1));

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href === '#hero' ? 'hero' : href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: 'rgba(11, 18, 32, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo — monogram + name + status dot */}
          <a
            href="#hero"
            onClick={e => { e.preventDefault(); handleNavClick('#hero'); }}
            className="flex items-center gap-3 group"
            style={{ textDecoration: 'none' }}
          >
            {/* Monogram */}
            <div
              className="w-8 h-8 rounded-md flex items-center justify-center font-bold text-sm shrink-0 transition-all duration-200 group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #3987FF, #35D6E8)',
                color: '#fff',
              }}
            >
              FK
            </div>
            {/* Name + status */}
            <div className="hidden sm:flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-wide" style={{ color: '#F5F7FA' }}>
                FELIK KRISWANTO
              </span>
              <span className="flex items-center gap-1 text-xs mt-0.5" style={{ color: '#5A6478' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#10b981', boxShadow: '0 0 4px #10b981' }} />
                AVAILABLE
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={e => { e.preventDefault(); handleNavClick(href); }}
                  className="relative px-3 py-2 text-xs font-semibold tracking-wider transition-colors duration-150"
                  style={{
                    color: isActive ? '#35D6E8' : '#5A6478',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#A8B3C5'; }}
                  onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.color = '#5A6478'; }}
                >
                  {label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-1 right-1 h-px"
                      style={{ background: '#35D6E8' }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-md transition-colors"
            style={{ color: '#A8B3C5' }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#0B1220' }}
          >
            <nav className="flex flex-col px-6 py-4 gap-1">
              {NAV_LINKS.map(({ label, href }) => {
                const id = href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={e => { e.preventDefault(); handleNavClick(href); }}
                    className="px-3 py-3 rounded-lg text-xs font-semibold tracking-wider transition-colors duration-150"
                    style={{
                      color: isActive ? '#35D6E8' : '#A8B3C5',
                      background: isActive ? 'rgba(53,214,232,0.07)' : 'transparent',
                      textDecoration: 'none',
                    }}
                  >
                    {label}
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
