import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateWellnessReflection, WellnessReflection } from '../services/ai';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const SLIDERS = [
  { key: 'energy' as const, label: 'Energy', color: '#F59E0B', icon: '⚡' },
  { key: 'mood' as const, label: 'Mood', color: '#8B5CF6', icon: '🌙' },
  { key: 'pressure' as const, label: 'Academic Pressure', color: '#F43F5E', icon: '📚', inverted: true },
  { key: 'social' as const, label: 'Social Connection', color: '#22D3EE', icon: '🤝' },
  { key: 'rest' as const, label: 'Rest', color: '#10B981', icon: '💤' },
];

type BreathePhase = 'in' | 'hold' | 'out';

function BreathingCircle() {
  const [phase, setPhase] = useState<BreathePhase>('in');
  const [active, setActive] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const PHASES: { phase: BreathePhase; label: string; duration: number }[] = [
    { phase: 'in', label: 'Breathe in', duration: 4000 },
    { phase: 'hold', label: 'Hold', duration: 2000 },
    { phase: 'out', label: 'Breathe out', duration: 6000 },
  ];

  const currentPhase = PHASES.find(p => p.phase === phase)!;

  useEffect(() => {
    if (!active) return;
    let idx = PHASES.findIndex(p => p.phase === phase);
    const t = setTimeout(() => {
      const next = PHASES[(idx + 1) % PHASES.length];
      setPhase(next.phase);
    }, currentPhase.duration);
    return () => clearTimeout(t);
  }, [phase, active]);

  const scaleMap: Record<BreathePhase, number> = { in: 1.3, hold: 1.3, out: 0.85 };
  const opacityMap: Record<BreathePhase, number> = { in: 1, hold: 0.9, out: 0.6 };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center" style={{ width: 180, height: 180 }}>
        {/* Outer rings */}
        {[160, 140, 120].map((size, i) => (
          <motion.div
            key={size}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              border: `1px solid rgba(139,92,246,${0.1 - i * 0.02})`,
            }}
            animate={active ? {
              scale: phase === 'in' ? [1, 1.1] : phase === 'hold' ? 1.1 : [1.1, 1],
              opacity: [0.3, 0.5, 0.3],
            } : {}}
            transition={{ duration: currentPhase.duration / 1000, ease: 'easeInOut', delay: i * 0.1 }}
          />
        ))}

        {/* Main breathing circle */}
        <motion.div
          className="absolute rounded-full cursor-pointer"
          style={{
            width: 100,
            height: 100,
            background: 'radial-gradient(circle at 35% 35%, rgba(167,139,250,0.8), rgba(124,58,237,0.6), rgba(76,29,149,0.4))',
            boxShadow: '0 0 40px rgba(124,58,237,0.4), 0 0 80px rgba(124,58,237,0.2)',
          }}
          animate={active ? {
            scale: scaleMap[phase],
            opacity: opacityMap[phase],
          } : { scale: 1, opacity: 0.7 }}
          transition={{
            duration: currentPhase.duration / 1000,
            ease: phase === 'hold' ? 'linear' : 'easeInOut',
          }}
          onClick={() => setActive(a => !a)}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)' }}
          />
        </motion.div>

        {/* Center text */}
        {!active && (
          <div className="absolute text-white/50 text-xs font-body text-center pointer-events-none">
            Tap to start
          </div>
        )}
      </div>

      {/* Phase label */}
      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="text-center"
          >
            <div className="font-heading font-semibold text-white text-lg">{currentPhase.label}</div>
            <div className="text-white/30 text-xs font-body mt-1">
              {currentPhase.duration / 1000}s
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!active && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white/30 text-sm font-body text-center max-w-[200px]"
        >
          A 4-2-6 breathing pattern to calm your nervous system
        </motion.p>
      )}
    </div>
  );
}

function WellnessSlider({ slider, value, onChange }: {
  slider: typeof SLIDERS[0];
  value: number;
  onChange: (v: number) => void;
}) {
  const fillPct = ((value - 1) / 9) * 100;

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{slider.icon}</span>
          <span className="text-white/80 text-sm font-body font-medium">{slider.label}</span>
        </div>
        <span className="font-heading font-bold" style={{ color: slider.color }}>
          {value}<span className="text-white/30 text-xs">/10</span>
        </span>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="slider-filled w-full"
        style={{ '--value': `${fillPct}%` } as React.CSSProperties}
        aria-label={slider.label}
        aria-valuemin={1}
        aria-valuemax={10}
        aria-valuenow={value}
      />
      <div className="flex justify-between text-white/20 text-xs font-body mt-1">
        <span>1</span>
        <span>10</span>
      </div>
    </div>
  );
}

export default function MindSpace() {
  const { data, updateWellness } = useApp();
  const { showToast } = useToast();
  const [localWellness, setLocalWellness] = useState(data.wellness);
  const [reflecting, setReflecting] = useState(false);
  const [reflection, setReflection] = useState<WellnessReflection | null>(null);

  const handleReflect = async () => {
    setReflecting(true);
    const result = await generateWellnessReflection(
      localWellness.energy,
      localWellness.mood,
      localWellness.pressure,
      localWellness.social,
      localWellness.rest,
    );
    updateWellness(localWellness);
    setReflection(result);
    setReflecting(false);
    showToast('Reflection complete. Remember: one small step.', 'success', '🌙');
  };

  return (
    <section id="mindspace" className="relative py-24 px-4" style={{ background: 'rgba(8,11,20,0.7)' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(16,185,129,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="section-label mb-3" style={{ color: '#34D399' }}>MindSpace</div>
          <h2
            className="font-heading font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Take a moment.
          </h2>
          <p className="text-white/50 font-body text-lg">
            How are you arriving today?
          </p>
          <p className="text-white/25 text-xs font-body mt-2 max-w-md mx-auto">
            This space provides supportive, educational reflection — not medical or psychological diagnosis.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left — Breathing */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-8"
          >
            <div
              className="glass-card p-8 w-full flex flex-col items-center"
              style={{ borderColor: 'rgba(16,185,129,0.15)' }}
            >
              <h3 className="font-heading font-semibold text-white mb-6 text-sm uppercase tracking-wider">
                Breathing Space
              </h3>
              <BreathingCircle />
            </div>

            {/* Wellbeing overview */}
            <div className="glass-card p-5 w-full">
              <div className="text-xs text-cp-green font-body uppercase tracking-wide mb-3">Today's Balance</div>
              <div className="grid grid-cols-5 gap-2">
                {SLIDERS.map(s => (
                  <div key={s.key} className="flex flex-col items-center gap-1">
                    <div className="text-lg">{s.icon}</div>
                    <div
                      className="font-heading font-bold text-sm"
                      style={{ color: s.color }}
                    >
                      {localWellness[s.key]}
                    </div>
                    <div className="text-white/30 text-xs font-body text-center leading-tight">
                      {s.label.split(' ')[0]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — Sliders + Reflection */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
            style={{ borderColor: 'rgba(16,185,129,0.15)' }}
          >
            <h3 className="font-heading font-semibold text-white mb-6 text-sm">Check In</h3>

            <div className="space-y-5 mb-7">
              {SLIDERS.map(s => (
                <WellnessSlider
                  key={s.key}
                  slider={s}
                  value={localWellness[s.key]}
                  onChange={v => setLocalWellness(w => ({ ...w, [s.key]: v }))}
                />
              ))}
            </div>

            <button
              onClick={handleReflect}
              disabled={reflecting}
              className="w-full py-3.5 font-heading font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-all"
              style={{
                background: 'linear-gradient(135deg, #059669, #047857)',
                border: '1px solid rgba(16,185,129,0.3)',
                boxShadow: '0 4px 20px rgba(16,185,129,0.2)',
                color: 'white',
                opacity: reflecting ? 0.7 : 1,
              }}
              id="reflect-btn"
            >
              {reflecting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Reflecting…
                </>
              ) : (
                'Reflect With Me →'
              )}
            </button>

            {/* Reflection output */}
            <AnimatePresence>
              {reflection && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 space-y-3"
                >
                  <div
                    className="rounded-2xl p-4"
                    style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.15)' }}
                  >
                    <div className="text-cp-green text-xs font-body uppercase tracking-wide mb-2">Reflection</div>
                    <p className="text-white/80 text-sm font-body leading-relaxed">{reflection.summary}</p>
                  </div>
                  <div
                    className="rounded-2xl p-4"
                    style={{ background: 'rgba(34,211,238,0.05)', border: '1px solid rgba(34,211,238,0.15)' }}
                  >
                    <div className="text-cp-cyan text-xs font-body uppercase tracking-wide mb-2">Suggestion</div>
                    <p className="text-white/80 text-sm font-body leading-relaxed">{reflection.recommendation}</p>
                  </div>
                  <div
                    className="rounded-2xl p-4"
                    style={{ background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.15)' }}
                  >
                    <div className="text-cp-gold text-xs font-body uppercase tracking-wide mb-2">✨ Small Win</div>
                    <p className="text-white/80 text-sm font-body leading-relaxed">{reflection.smallWin}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
