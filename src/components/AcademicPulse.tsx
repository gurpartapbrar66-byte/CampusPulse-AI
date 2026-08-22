import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

interface SubjectConfig {
  key: keyof typeof SUBJECT_CONFIGS;
  color: string;
  accentColor: string;
  icon: string;
  insight: string;
  animationType: 'math' | 'physics' | 'cs' | 'chemistry' | 'english';
}

const SUBJECT_CONFIGS = {
  Mathematics: {
    color: '#1a1a3a',
    accentColor: '#8B5CF6',
    icon: '∑',
    insight: 'Strong concepts. Recent errors are mainly calculation-based.',
    animationType: 'math' as const,
  },
  Physics: {
    color: '#0a1a2a',
    accentColor: '#22D3EE',
    icon: 'φ',
    insight: 'Formula application is your current growth area.',
    animationType: 'physics' as const,
  },
  'Computer Science': {
    color: '#0a2a1a',
    accentColor: '#10B981',
    icon: '{ }',
    insight: 'Excellent consistency. Keep building larger problems.',
    animationType: 'cs' as const,
  },
  Chemistry: {
    color: '#2a1a0a',
    accentColor: '#F59E0B',
    icon: '⚗',
    insight: 'Organic reactions need more practice sessions.',
    animationType: 'chemistry' as const,
  },
  English: {
    color: '#2a0a1a',
    accentColor: '#F43F5E',
    icon: '❝',
    insight: 'Strong comprehension. Analysis depth is growing steadily.',
    animationType: 'english' as const,
  },
};

// Math symbols floating
function MathAnimation() {
  const symbols = ['π', '√', '∑', '∞', 'Δ', '∫', '±'];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {symbols.map((s, i) => (
        <div
          key={i}
          className="absolute text-purple-400/20 font-heading font-bold select-none"
          style={{
            fontSize: `${10 + Math.random() * 12}px`,
            left: `${10 + (i * 13) % 80}%`,
            top: `${10 + (i * 17) % 75}%`,
            animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          {s}
        </div>
      ))}
    </div>
  );
}

// Physics orbital particles
function PhysicsAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-end pr-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border border-cyan-400/10" />
        <div className="absolute inset-2 rounded-full border border-cyan-400/15" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 -mt-1 -ml-1 rounded-full bg-cyan-400/30" />
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-400/50"
            style={{
              animation: `particleOrbit ${2 + i * 0.7}s linear infinite`,
              animationDelay: `${i * 0.3}s`,
              top: '50%', left: '50%',
              marginTop: -2, marginLeft: -2,
              '--orbit-r': `${14 + i * 6}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}

// CS code lines
function CSAnimation() {
  const lines = ['const learn = () => {', '  return growth;', '};', '_'];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-end pb-2 pl-2">
      <div className="font-mono text-green-400/25 text-xs leading-relaxed">
        {lines.map((line, i) => (
          <div key={i} style={{ animationDelay: `${i * 0.2}s` }}>
            {line === '_' ? (
              <span className="animate-pulse">|</span>
            ) : line}
          </div>
        ))}
      </div>
    </div>
  );
}

// Chemistry molecule
function ChemistryAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-end pr-4">
      <svg width="50" height="50" viewBox="0 0 50 50" className="opacity-20">
        <circle cx="25" cy="25" r="5" fill="#F59E0B" />
        <circle cx="10" cy="15" r="3" fill="#F59E0B" />
        <circle cx="40" cy="15" r="3" fill="#F59E0B" />
        <circle cx="10" cy="35" r="3" fill="#F59E0B" />
        <circle cx="40" cy="35" r="3" fill="#F59E0B" />
        <line x1="25" y1="25" x2="10" y2="15" stroke="#F59E0B" strokeWidth="1" />
        <line x1="25" y1="25" x2="40" y2="15" stroke="#F59E0B" strokeWidth="1" />
        <line x1="25" y1="25" x2="10" y2="35" stroke="#F59E0B" strokeWidth="1" />
        <line x1="25" y1="25" x2="40" y2="35" stroke="#F59E0B" strokeWidth="1" />
      </svg>
    </div>
  );
}

// English book animation
function EnglishAnimation() {
  return (
    <div className="absolute top-3 right-3 pointer-events-none">
      <div
        className="text-rose-400/20 text-2xl"
        style={{ animation: 'float 4s ease-in-out infinite' }}
      >
        📖
      </div>
    </div>
  );
}

function SubjectCard({ subject, score, config, index }: {
  subject: string;
  score: number;
  config: typeof SUBJECT_CONFIGS[keyof typeof SUBJECT_CONFIGS];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(eased * score));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, score]);

  const scoreColor = score >= 85 ? '#10B981' : score >= 75 ? '#8B5CF6' : score >= 65 ? '#F59E0B' : '#F43F5E';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass-card p-5 relative overflow-hidden"
      style={{ background: `linear-gradient(145deg, ${config.color}aa, rgba(13,18,36,0.7))` }}
    >
      {/* Subject-specific animation */}
      {config.animationType === 'math' && <MathAnimation />}
      {config.animationType === 'physics' && <PhysicsAnimation />}
      {config.animationType === 'cs' && <CSAnimation />}
      {config.animationType === 'chemistry' && <ChemistryAnimation />}
      {config.animationType === 'english' && <EnglishAnimation />}

      {/* Accent glow top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, transparent, ${config.accentColor}60, transparent)` }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{
                background: `${config.accentColor}15`,
                border: `1px solid ${config.accentColor}30`,
                color: config.accentColor,
              }}
            >
              {config.icon}
            </div>
            <div>
              <h3 className="font-heading font-semibold text-white text-sm">{subject}</h3>
              <span className="text-white/30 text-xs font-body">Subject</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span
              className="font-heading font-bold text-2xl"
              style={{ color: scoreColor }}
            >
              {animatedScore}%
            </span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="progress-track mb-3">
          <motion.div
            className="progress-fill"
            style={{ background: `linear-gradient(to right, ${config.accentColor}aa, ${config.accentColor})` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${score}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: [0.4, 0, 0.2, 1] }}
          />
        </div>

        {/* AI insight */}
        <p className="text-white/50 text-xs font-body leading-relaxed">{config.insight}</p>
      </div>
    </motion.div>
  );
}

function AcademicScore({ score }: { score: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-1 mb-8"
    >
      <div className="text-white/40 text-xs font-body uppercase tracking-widest mb-2">Overall Academic Score</div>
      <div className="font-heading font-bold gradient-text" style={{ fontSize: 72, lineHeight: 1 }}>
        {score}%
      </div>
      <div className="flex items-center gap-2 mt-1">
        <div className="w-2 h-2 rounded-full bg-cp-green animate-pulse" />
        <span className="text-cp-green-soft text-sm font-body">Strong Performance</span>
      </div>
    </motion.div>
  );
}

export default function AcademicPulse() {
  const { data, academicScore } = useApp();
  const { showToast } = useToast();

  return (
    <section id="academic" className="relative py-24 px-4">
      {/* Bg glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 800, height: 400,
          background: 'radial-gradient(ellipse, rgba(139,92,246,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="section-label mb-3">Academic Pulse</div>
          <h2 className="font-heading font-bold text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            See where you're <span className="gradient-text">improving</span> —
            <br />
            and where your mistakes are teaching you.
          </h2>
        </motion.div>

        {/* Overall score */}
        <AcademicScore score={academicScore} />

        {/* Subject cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {Object.entries(data.marks).map(([subject, score], index) => {
            const config = SUBJECT_CONFIGS[subject as keyof typeof SUBJECT_CONFIGS];
            if (!config) return null;
            return (
              <SubjectCard
                key={subject}
                subject={subject}
                score={score}
                config={config}
                index={index}
              />
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            onClick={() => {
              document.getElementById('mistakemirror')?.scrollIntoView({ behavior: 'smooth' });
              showToast('Opening MistakeMirror AI →', 'info', '🎯');
            }}
            className="btn-secondary"
            id="academic-open-mistake-mirror"
          >
            Analyze a Mistake with MistakeMirror →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
