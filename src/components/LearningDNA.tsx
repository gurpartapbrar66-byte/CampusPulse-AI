import { motion } from 'framer-motion';

const TRAITS = [
  { label: 'Concept Understanding', value: 89, color: '#8B5CF6', desc: 'Your strongest learning pillar' },
  { label: 'Problem Solving', value: 81, color: '#22D3EE', desc: 'Systematic and logical approach' },
  { label: 'Accuracy', value: 64, color: '#F59E0B', desc: 'Growth area — small errors add up' },
  { label: 'Consistency', value: 87, color: '#10B981', desc: 'Strong daily study rhythm' },
  { label: 'Time Management', value: 61, color: '#F43F5E', desc: 'Work in progress — building habits' },
];

function RadarChart() {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 80;
  const n = TRAITS.length;

  const points = TRAITS.map((trait, i) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const radius = (trait.value / 100) * r;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      outerX: cx + r * Math.cos(angle),
      outerY: cy + r * Math.sin(angle),
      labelX: cx + (r + 24) * Math.cos(angle),
      labelY: cy + (r + 24) * Math.sin(angle),
    };
  });

  const polygon = points.map(p => `${p.x},${p.y}`).join(' ');
  const outerPolygon = points.map(p => `${p.outerX},${p.outerY}`).join(' ');

  // Grid rings
  const rings = [0.25, 0.5, 0.75, 1].map(scale =>
    TRAITS.map((_, i) => {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
      return `${cx + r * scale * Math.cos(angle)},${cy + r * scale * Math.sin(angle)}`;
    }).join(' ')
  );

  return (
    <div className="relative flex items-center justify-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Grid rings */}
        {rings.map((pts, i) => (
          <polygon
            key={i}
            points={pts}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {/* Axis lines */}
        {points.map((p, i) => (
          <line
            key={i}
            x1={cx} y1={cy}
            x2={p.outerX} y2={p.outerY}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {/* Data polygon */}
        <motion.polygon
          points={outerPolygon}
          fill="rgba(139,92,246,0.04)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <motion.polygon
          points={polygon}
          fill="rgba(139,92,246,0.15)"
          stroke="#8B5CF6"
          strokeWidth="2"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
        {/* Data points */}
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x} cy={p.y}
            r="4"
            fill={TRAITS[i].color}
            stroke="rgba(13,18,36,1)"
            strokeWidth="2"
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1 + i * 0.1 }}
            style={{ transformOrigin: `${p.x}px ${p.y}px` }}
          />
        ))}
        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3" fill="#8B5CF6" opacity={0.5} />
      </svg>
    </div>
  );
}

function TraitBar({ trait, index }: { trait: typeof TRAITS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-center gap-4"
    >
      {/* Radial indicator */}
      <div className="relative flex-shrink-0" style={{ width: 44, height: 44 }}>
        <svg width={44} height={44} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={22} cy={22} r={18} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3.5" />
          <motion.circle
            cx={22} cy={22} r={18}
            fill="none"
            stroke={trait.color}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 18}
            initial={{ strokeDashoffset: 2 * Math.PI * 18 }}
            whileInView={{ strokeDashoffset: 2 * Math.PI * 18 * (1 - trait.value / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-heading font-bold text-white" style={{ fontSize: 9 }}>
            {trait.value}
          </span>
        </div>
      </div>

      <div className="flex-1">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-white/80 text-sm font-body font-medium">{trait.label}</span>
          <span className="text-xs font-body" style={{ color: trait.color }}>{trait.value}%</span>
        </div>
        <div className="progress-track" style={{ height: 4 }}>
          <motion.div
            className="progress-fill h-full"
            style={{ background: `linear-gradient(to right, ${trait.color}80, ${trait.color})` }}
            initial={{ width: 0 }}
            whileInView={{ width: `${trait.value}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: [0.4, 0, 0.2, 1] }}
          />
        </div>
        <p className="text-white/30 text-xs font-body mt-1">{trait.desc}</p>
      </div>
    </motion.div>
  );
}

export default function LearningDNA() {
  const strongest = TRAITS.reduce((a, b) => a.value > b.value ? a : b);
  const weakest = TRAITS.reduce((a, b) => a.value < b.value ? a : b);

  return (
    <section className="relative py-20 px-4" style={{ background: 'rgba(13,18,36,0.3)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label mb-3">Learning DNA</div>
          <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
            Your <span className="gradient-text">Learning DNA</span>
          </h2>
          <p className="text-white/40 font-body mt-2 max-w-lg">
            A deep map of how you absorb, retain, and apply knowledge.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Radar chart */}
          <div className="flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8 w-full flex flex-col items-center"
            >
              <h3 className="font-heading font-semibold text-white/60 text-sm mb-6 tracking-wider uppercase">
                Trait Radar
              </h3>
              <RadarChart />
              {/* Legend */}
              <div className="flex flex-wrap gap-3 mt-6 justify-center">
                {TRAITS.map(trait => (
                  <div key={trait.label} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: trait.color }} />
                    <span className="text-white/40 text-xs font-body">{trait.label.split(' ')[0]}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* AI Summary */}
            <div className="glass-card p-5 w-full grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-xs text-white/40 font-body uppercase tracking-wide mb-1">Strongest Trait</div>
                <div className="font-heading font-bold text-sm" style={{ color: strongest.color }}>
                  {strongest.label}
                </div>
                <div className="text-2xl font-heading font-bold text-white mt-1">{strongest.value}%</div>
              </div>
              <div className="text-center border-l border-white/10">
                <div className="text-xs text-white/40 font-body uppercase tracking-wide mb-1">Growth Area</div>
                <div className="font-heading font-bold text-sm" style={{ color: weakest.color }}>
                  {weakest.label}
                </div>
                <div className="text-2xl font-heading font-bold text-white mt-1">{weakest.value}%</div>
              </div>
            </div>
          </div>

          {/* Trait bars */}
          <div className="space-y-5">
            {TRAITS.map((trait, i) => (
              <TraitBar key={trait.label} trait={trait} index={i} />
            ))}

            {/* AI insight box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-6 p-4 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(34,211,238,0.05))',
                border: '1px solid rgba(139,92,246,0.2)',
              }}
            >
              <div className="text-xs text-cp-violet-glow font-body font-medium mb-2 uppercase tracking-wide">✦ AI Learning Insight</div>
              <p className="text-white/75 text-sm font-body leading-relaxed">
                Your <strong className="text-cp-violet-glow">Concept Understanding</strong> is your biggest academic asset. 
                Channel it towards <strong className="text-cp-gold">Accuracy</strong> — try slowing down before your final step 
                in calculations. Even a 5% improvement in accuracy typically moves your score by 8–12 marks.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
