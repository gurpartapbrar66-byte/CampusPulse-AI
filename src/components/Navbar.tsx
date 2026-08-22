import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Academic', href: '#academic' },
  { label: 'MistakeMirror', href: '#mistakemirror' },
  { label: 'GradeLab', href: '#gradelab' },
  { label: 'MindSpace', href: '#mindspace' },
  { label: 'CampusConnect', href: '#campusconnect' },
  { label: 'Future You', href: '#futureyou' },
  { label: 'Mistake Library', href: '#mistakelibrary' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const { data, setMode } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection observer for active section
  useEffect(() => {
    const sections = NAV_ITEMS.map(item => item.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-4 left-1/2 z-40 -translate-x-1/2"
        style={{ width: 'min(95vw, 1100px)' }}
        role="navigation"
        aria-label="Main navigation"
      >
        <div
          className={`rounded-2xl px-4 py-3 flex items-center gap-4 transition-all duration-300 ${
            scrolled
              ? 'glass border border-cp-violet/20'
              : 'bg-transparent border border-transparent'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => scrollTo('#overview')}
            className="flex items-center gap-2.5 flex-shrink-0"
            aria-label="CampusPulse AI home"
          >
            <div
              className="w-8 h-8 rounded-full flex-shrink-0"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #C4B5FD, #7C3AED, #4C1D95)',
                boxShadow: '0 0 16px rgba(124,58,237,0.5)',
              }}
            />
            <span className="font-heading font-bold text-white text-sm hidden sm:block whitespace-nowrap">
              CampusPulse <span className="gradient-text">AI</span>
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV_ITEMS.map(item => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;
              return (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-body font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-cp-violet/20 border border-cp-violet/30'
                      : 'text-white/50 hover:text-white/90 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3 ml-auto flex-shrink-0">
            {/* Mode toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-white/5 rounded-xl p-1 border border-white/10">
              {(['demo', 'my'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setMode(mode)}
                  className={`px-3 py-1 rounded-lg text-xs font-heading font-semibold transition-all duration-200 ${
                    data.mode === mode
                      ? 'bg-cp-violet text-white shadow-lg'
                      : 'text-white/40 hover:text-white/70'
                  }`}
                  aria-pressed={data.mode === mode}
                >
                  {mode === 'demo' ? 'Demo' : 'My Data'}
                </button>
              ))}
            </div>

            {/* AI status */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cp-green/10 border border-cp-green/20">
              <div className="w-1.5 h-1.5 rounded-full bg-cp-green animate-pulse" />
              <span className="text-cp-green text-xs font-body font-medium">AI Ready</span>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              <span className={`w-5 h-0.5 bg-white/70 transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-5 h-0.5 bg-white/70 transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`w-5 h-0.5 bg-white/70 transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 left-4 right-4 z-30 glass rounded-2xl p-4 border border-cp-violet/20 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 mb-4">
              {NAV_ITEMS.map(item => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="px-3 py-2.5 rounded-xl text-sm font-body font-medium text-white/70 hover:text-white hover:bg-white/10 transition-all text-left"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="border-t border-white/10 pt-3 flex items-center justify-between">
              <div className="flex items-center gap-1 bg-white/5 rounded-xl p-1">
                {(['demo', 'my'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => { setMode(mode); setMobileOpen(false); }}
                    className={`px-3 py-1 rounded-lg text-xs font-heading font-semibold transition-all duration-200 ${
                      data.mode === mode ? 'bg-cp-violet text-white' : 'text-white/40'
                    }`}
                  >
                    {mode === 'demo' ? 'Demo Data' : 'My Data'}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cp-green animate-pulse" />
                <span className="text-cp-green text-xs font-body">AI Ready</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
