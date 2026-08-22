import { motion } from 'framer-motion';

const TIMELINE = [
  { label: 'Today', icon: '📍' },
  { label: 'Tomorrow', icon: '🌅' },
  { label: '3 Days', icon: '📈' },
  { label: 'Next Week', icon: '🚀' },
];

const CURRENT_PATH = [
  { day: 'Today', note: 'Cramming 4 subjects', pressure: 9, energy: 4 },
  { day: 'Tomorrow', note: 'Fatigue setting in', pressure: 8, energy: 3 },
  { day: '3 Days', note: 'More deadline pressure', pressure: 9, energy: 3 },
  { day: 'Next Week', note: 'Burnout risk elevated', pressure: 10, energy: 2 },
];

const AI_PATH = [
  { day: 'Today', note: 'Focus on top 2 priorities', pressure: 7, energy: 6 },
  { day: 'Tomorrow', note: 'Scheduled break + light revision', pressure: 6, energy: 7 },
  { day: '3 Days', note: 'More balanced workload', pressure: 6, energy: 7 },
  { day: 'Next Week', note: 'Strong momentum, lower stress', pressure: 5, energy: 8 },
];

function PathCard({ title, data, color, isRecommended }: {
  title: string;
  data: typeof CURRENT_PATH;
  color: string;
  isRecommended: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-5 flex-1"
      style={{ borderColor: `${color}25` }}
    >
      <div className="flex items-center gap-2 mb-5">
        {isRecommended && (
          <span className="px-2 py-0.5 rounded-full text-xs font-heading font-semibold"
            style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
          >
            AI Recommended
          </span>
        )}
        <h3 className="font-heading font-semibold text-sm" style={{ color: isRecommended ? color : 'rgba(255,255,255,0.4)' }}>
          {title}
        </h3>
      </div>

      <div className="space-y-3">
        {data.map((item, i) => (
          <motion.div
            key={item.day}
            initial={{ opacity: 0, x: isRecommended ? 10 : -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 + 0.2 }}
            className="flex items-start gap-3"
          >
            {/* Timeline dot */}
            <div className="flex flex-col items-center gap-1 flex-shrink-0 pt-1">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  background: color,
                  boxShadow: isRecommended ? `0 0 8px ${color}60` : 'none',
                  opacity: isRecommended ? 1 : 0.4,
                }}
              />
              {i < data.length - 1 && (
                <div
                  className="w-px flex-1"
                  style={{
                    height: 20,
                    background: `linear-gradient(to bottom, ${color}40, transparent)`,
                  }}
                />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="text-white/50 text-xs font-body">{item.day}</span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-xs">⚡</span>
                    <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.energy * 10}%`, background: '#F59E0B' }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs">📚</span>
                    <div className="w-10 h-1 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${item.pressure * 10}%`, background: '#F43F5E' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <p
                className="text-sm font-body mt-0.5"
                style={{ color: isRecommended ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.4)' }}
              >
                {item.note}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default function FutureYou() {
  return (
    <section id="futureyou" className="relative py-24 px-4" style={{ background: 'rgba(13,18,36,0.4)' }}>
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: 700, height: 500,
          background: 'radial-gradient(ellipse at bottom right, rgba(34,211,238,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label mb-3">Future You</div>
          <h2
            className="font-heading font-bold text-white mb-3"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            See where today's choices
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #A78BFA, #22D3EE)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              could take your week.
            </span>
          </h2>
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-body"
            style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', color: '#FCD34D' }}
          >
            ⚠ This is a projection/estimate — not a guaranteed prediction. Your choices define your path.
          </div>
        </motion.div>

        {/* Timeline header */}
        <div className="hidden sm:flex items-center justify-between mb-6 px-6">
          {TIMELINE.map((t, i) => (
            <motion.div
              key={t.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-1"
            >
              <span className="text-xl">{t.icon}</span>
              <span className="text-white/50 text-xs font-body uppercase tracking-wider">{t.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Path comparison */}
        <div className="flex flex-col sm:flex-row gap-4">
          <PathCard
            title="Current Routine"
            data={CURRENT_PATH}
            color="#F43F5E"
            isRecommended={false}
          />
          <PathCard
            title="AI Recommended Routine"
            data={AI_PATH}
            color="#10B981"
            isRecommended={true}
          />
        </div>

        {/* Bottom insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 glass-card p-5 text-center"
        >
          <p className="text-white/60 text-sm font-body leading-relaxed max-w-xl mx-auto">
            The difference between the two paths isn't about working harder — it's about working in a way that your energy can sustain.
            <span className="text-cp-violet-glow"> Small daily adjustments compound into meaningful improvement.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
