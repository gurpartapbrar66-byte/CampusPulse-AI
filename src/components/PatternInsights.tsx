import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { generatePatternInsights, PatternInsight } from '../services/ai';
import { useApp } from '../context/AppContext';

export default function PatternInsights() {
  const { data } = useApp();
  const [insights, setInsights] = useState<PatternInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    generatePatternInsights(
      data.wellness.energy,
      data.wellness.mood,
      data.wellness.pressure,
      data.marks,
    ).then(ins => {
      setInsights(ins);
      setLoading(false);
    });
  }, [data.wellness, data.marks]);

  return (
    <section className="relative py-20 px-4" style={{ background: 'rgba(8,11,20,0.6)' }}>
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: 600, height: 400,
          background: 'radial-gradient(ellipse at right, rgba(124,58,237,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="section-label mb-3">Pattern Insights</div>
          <h2
            className="font-heading font-bold text-white mb-2"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}
          >
            Patterns I <span className="gradient-text">Found</span>
          </h2>
          <p className="text-white/40 font-body text-sm">
            {data.mode === 'demo'
              ? 'Based on your recorded demo data. Switch to My Data to see your real patterns.'
              : 'Based on your entered data. Insights update as your data changes.'}
          </p>
        </motion.div>

        {loading ? (
          <div className="flex items-center gap-3 py-10">
            <div className="w-5 h-5 border-2 border-cp-violet/30 border-t-cp-violet rounded-full animate-spin" />
            <span className="text-white/40 text-sm font-body">Analyzing patterns…</span>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {insights.map((insight, i) => (
              <motion.div
                key={insight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5"
                whileHover={{ y: -4, borderColor: 'rgba(139,92,246,0.3)' }}
              >
                <div className="text-2xl mb-3">{insight.icon}</div>
                <h3 className="font-heading font-semibold text-white text-sm mb-2">{insight.title}</h3>
                <p className="text-white/60 text-xs font-body leading-relaxed mb-3">{insight.description}</p>
                <div
                  className="px-3 py-2 rounded-xl text-xs font-body"
                  style={{ background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.15)', color: '#C4B5FD' }}
                >
                  → {insight.actionable}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-center text-white/20 text-xs font-body"
        >
          Pattern insights are observations to guide reflection, not scientific conclusions.
        </motion.div>
      </div>
    </section>
  );
}
