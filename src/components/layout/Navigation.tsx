'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useActiveSection } from '@/hooks/useActiveSection';

const NAV_LINKS = [
  { label: 'About',      href: '#about' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'QA',         href: '#qa' },
  { label: 'Contact',    href: '#contact' },
] as const;

const SECTION_IDS = NAV_LINKS.map(l => l.href.slice(1));

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const id = href === '#hero' ? 'hero' : href.slice(1);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-shadow duration-300"
      style={{
        background: '#ffffff',
        borderBottom: '1px solid #E2E8F0',
        boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,0.07)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">

          {/* ── Logo ── */}
          <a
            href="#hero"
            onClick={e => { e.preventDefault(); scrollTo('#hero'); }}
            className="flex items-center gap-3 shrink-0 group"
            style={{ textDecoration: 'none' }}
          >
            {/* Monogram badge */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center font-extrabold text-sm shrink-0 transition-transform duration-200 group-hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #38BDF8 100%)',
                color: '#fff',
                letterSpacing: '0.02em',
              }}
            >
              FK
            </div>

            {/* Name + status — hidden on very small screens */}
            <div className="hidden sm:flex flex-col justify-center leading-none gap-0.5">
              <span
                className="text-sm font-bold tracking-wide"
                style={{ color: '#17243A', letterSpacing: '0.03em' }}
              >
                Felik Kriswanto
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#16A34A' }}
                />
                <span
                  className="text-xs font-medium"
                  style={{ color: '#16A34A' }}
                >
                  Available
                </span>
              </span>
            </div>
          </a>

          {/* ── Desktop nav ── */}
          <nav className="hidden md:flex items-center" aria-label="Main navigation">
            {NAV_LINKS.map(({ label, href }) => {
              const id      = href.slice(1);
              const isActive = activeSection === id;

              return (
                <a
                  key={href}
                  href={href}
                  onClick={e => { e.preventDefault(); scrollTo(href); }}
                  className="relative px-4 py-2 text-sm font-medium transition-colors duration-150"
                  style={{
                    color: isActive ? '#2563EB' : '#526176',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    if (!isActive)
                      (e.currentTarget as HTMLElement).style.color = '#17243A';
                  }}
                  onMouseLeave={e => {
                    if (!isActive)
                      (e.currentTarget as HTMLElement).style.color = '#526176';
                  }}
                >
                  {label}

                  {/* Underline indicator for active item */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ background: '#2563EB' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ── Mobile hamburger ── */}
          <button
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg transition-colors"
            style={{
              color: '#526176',
              background: mobileOpen ? '#F1F5F9' : 'transparent',
              border: '1px solid',
              borderColor: mobileOpen ? '#E2E8F0' : 'transparent',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
            style={{ borderTop: '1px solid #E2E8F0', background: '#fff' }}
          >
            <nav className="flex flex-col px-6 py-4 gap-0.5">
              {NAV_LINKS.map(({ label, href }) => {
                const id       = href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={e => { e.preventDefault(); scrollTo(href); }}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    style={{
                      color:      isActive ? '#2563EB' : '#526176',
                      background: isActive ? 'rgba(37,99,235,0.06)' : 'transparent',
                      textDecoration: 'none',
                    }}
                  >
                    {isActive && (
                      <span className="w-1 h-4 rounded-full shrink-0" style={{ background: '#2563EB' }} />
                    )}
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
