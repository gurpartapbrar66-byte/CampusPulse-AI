import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return <span ref={ref}>{display}{suffix}</span>;
}

function PulseRing({ score, label, size = 200 }: { score: number; label: string; size?: number }) {
  const circumference = 2 * Math.PI * (size / 2 - 16);
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute" style={{ transform: 'rotate(-90deg)' }}>
        {/* Track */}
        <circle
          cx={size / 2} cy={size / 2}
          r={size / 2 - 16}
          fill="none"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="8"
        />
        {/* Progress */}
        <motion.circle
          cx={size / 2} cy={size / 2}
          r={size / 2 - 16}
          fill="none"
          stroke="url(#pulseGrad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        />
        <defs>
          <linearGradient id="pulseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="font-heading font-bold text-white" style={{ fontSize: size === 200 ? 42 : 22 }}>
          <AnimatedNumber value={score} />
        </span>
        <span className="text-white/40 font-body" style={{ fontSize: size === 200 ? 11 : 9 }}>/ 100</span>
        <span
          className="font-heading font-semibold mt-1 gradient-text"
          style={{ fontSize: size === 200 ? 11 : 8, letterSpacing: 2, textTransform: 'uppercase' }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const { pulseScore, academicScore, wellnessScore, socialScore } = useApp();
  const { showToast } = useToast();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="overview" className="relative min-h-screen flex items-center pt-24 pb-16 px-4">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute"
          style={{
            top: '20%', left: '15%',
            width: 600, height: 600,
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.07) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute"
          style={{
            top: '40%', right: '10%',
            width: 500, height: 500,
            background: 'radial-gradient(ellipse, rgba(34,211,238,0.05) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT — Text */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-cp-violet/30 bg-cp-violet/10"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-cp-violet-glow animate-pulse" />
              <span className="text-cp-violet-glow text-xs font-body font-medium tracking-wide">AI-Powered Student Companion</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading font-bold text-white leading-tight mb-5"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 4.2rem)' }}
            >
              Turn your mistakes
              <br />
              <span className="gradient-text">into momentum.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-white/55 font-body leading-relaxed mb-8 max-w-lg"
              style={{ fontSize: '1.05rem' }}
            >
              CampusPulse brings academics, wellbeing, social connection and future planning into one calm AI-powered space.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap gap-4 items-center mb-6"
            >
              <button
                onClick={() => {
                  showToast('Demo data loaded. Explore away!', 'success', '✨');
                  scrollTo('academic');
                }}
                className="btn-primary flex items-center gap-2"
                id="hero-try-demo"
              >
                <span>✨</span> Try Demo Data
              </button>
              <button
                onClick={() => scrollTo('mistakemirror')}
                className="btn-secondary flex items-center gap-2"
                id="hero-analyze-mistake"
              >
                Analyze a Mistake <span>→</span>
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-white/30 text-sm font-body"
            >
              One small win at a time.
            </motion.p>

            {/* Insight snippet */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-8 glass-card p-4 max-w-lg"
            >
              <div className="flex items-start gap-3">
                <div
                  className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-sm"
                  style={{
                    background: 'radial-gradient(circle, #8B5CF6, #5B21B6)',
                    boxShadow: '0 0 12px rgba(124,58,237,0.4)',
                  }}
                >
                  ✦
                </div>
                <div>
                  <p className="text-xs text-cp-violet-glow font-body font-medium mb-1">CampusPulse Insight</p>
                  <p className="text-white/80 text-sm font-body leading-relaxed">
                    Your academic workload is increasing this week while your reported energy is slightly lower.
                  </p>
                  <p className="text-white/50 text-xs font-body mt-1.5">
                    <span className="text-cp-cyan">AI rec:</span> Start with your highest-priority task, break into smaller sessions.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Student Pulse visualization */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Main pulse ring */}
            <div className="relative">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: 'radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)',
                  transform: 'scale(1.4)',
                }}
              />
              <PulseRing score={pulseScore} label="Balanced" size={220} />
              <div className="absolute -top-2 -right-2 text-xs font-heading font-semibold text-white/40 tracking-widest uppercase">
                Student Pulse
              </div>
            </div>

            {/* Sub-indicators */}
            <div className="flex gap-6 flex-wrap justify-center">
              {[
                { label: 'Academic', score: academicScore, color: '#8B5CF6', id: 'sub-academic' },
                { label: 'Wellness', score: wellnessScore, color: '#10B981', id: 'sub-wellness' },
                { label: 'Social', score: socialScore, color: '#22D3EE', id: 'sub-social' },
              ].map(item => (
                <SubIndicator key={item.label} {...item} />
              ))}
            </div>

            {/* Small Win section */}
            <SmallWinCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SubIndicator({ label, score, color, id }: { label: string; score: number; color: string; id: string }) {
  const circumference = 2 * Math.PI * 32;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div id={id} className="flex flex-col items-center gap-2">
      <div className="relative flex items-center justify-center" style={{ width: 80, height: 80 }}>
        <svg width={80} height={80} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={40} cy={40} r={32} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="5" />
          <motion.circle
            cx={40} cy={40} r={32}
            fill="none"
            stroke={color}
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1], delay: 0.5 }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-heading font-bold text-white text-lg">
            <AnimatedNumber value={score} suffix="%" />
          </span>
        </div>
      </div>
      <span className="text-xs font-body text-white/50 uppercase tracking-wider">{label}</span>
    </div>
  );
}

function SmallWinCard() {
  const { showToast } = useToast();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-card p-4 w-full max-w-xs border-cp-gold/20"
      style={{ borderColor: 'rgba(245,158,11,0.2)' }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-cp-gold text-sm">✨</span>
        <span className="text-xs font-heading font-semibold text-cp-gold tracking-wide uppercase">Your Small Win</span>
      </div>
      <p className="text-white/80 text-sm font-body leading-relaxed mb-3">
        Spend 25 minutes reviewing the Physics concepts you most frequently miss.
      </p>
      <button
        onClick={() => showToast('Small win started! 25-min Physics session queued.', 'success', '✨')}
        className="btn-secondary text-xs py-2 px-4 w-full"
        id="start-small-win"
        style={{ color: '#FCD34D', borderColor: 'rgba(245,158,11,0.3)' }}
      >
        Start Small →
      </button>
    </motion.div>
  );
}
