import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const DEMO_DISTRIBUTION = [
  { type: 'Calculation Error', pct: 32, color: '#8B5CF6', icon: '⚡' },
  { type: 'Concept Gap', pct: 24, color: '#22D3EE', icon: '💡' },
  { type: 'Careless Error', pct: 21, color: '#F59E0B', icon: '⚠️' },
  { type: 'Time Pressure', pct: 15, color: '#F43F5E', icon: '⏱' },
  { type: 'Misread Question', pct: 8, color: '#10B981', icon: '📖' },
];

const ADD_FIELDS = [
  { label: 'Subject', key: 'subject', type: 'select' as const },
  { label: 'Mistake Type', key: 'mistakeType', type: 'select' as const },
  { label: 'Concept', key: 'concept', type: 'text' as const },
  { label: 'Severity', key: 'severity', type: 'select' as const },
];

const SUBJECTS = ['Mathematics', 'Physics', 'Computer Science', 'Chemistry', 'English'];
const MISTAKE_TYPES = ['Calculation Error', 'Concept Gap', 'Careless Error', 'Time Pressure', 'Misread Question', 'Formula Misapplication', 'Logic Error'];
const SEVERITIES = ['low', 'medium', 'high'];

export default function MistakeAnalytics() {
  const { data, mistakeDistribution, addMistake } = useApp();
  const { showToast } = useToast();
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState({
    subject: SUBJECTS[0],
    mistakeType: MISTAKE_TYPES[0],
    concept: '',
    severity: 'medium' as 'low' | 'medium' | 'high',
  });

  // Use real data if available, demo otherwise
  const isDemo = data.mode === 'demo';
  const distribution = isDemo
    ? DEMO_DISTRIBUTION
    : (() => {
        const total = Object.values(mistakeDistribution).reduce((a, b) => a + b, 0) || 1;
        return Object.entries(mistakeDistribution).map(([type, count], i) => ({
          type,
          pct: Math.round((count / total) * 100),
          color: DEMO_DISTRIBUTION[i % DEMO_DISTRIBUTION.length].color,
          icon: DEMO_DISTRIBUTION.find(d => d.type === type)?.icon || '⚡',
        })).sort((a, b) => b.pct - a.pct);
      })();

  const biggest = distribution[0];
  const mostAffected = isDemo ? 'Mathematics' : Object.entries(
    data.mistakes.reduce((acc, m) => ({ ...acc, [m.subject]: (acc[m.subject] || 0) + 1 }), {} as Record<string, number>)
  ).sort(([, a], [, b]) => b - a)[0]?.[0] || 'Mathematics';

  const handleAddMistake = () => {
    if (!form.concept.trim()) {
      showToast('Please enter a concept name.', 'warning', '⚠️');
      return;
    }
    addMistake(form);
    showToast('Mistake added to your library!', 'success', '✓');
    setShowAddForm(false);
    setForm({ subject: SUBJECTS[0], mistakeType: MISTAKE_TYPES[0], concept: '', severity: 'medium' });
  };

  return (
    <section className="relative py-20 px-4" style={{ background: 'rgba(8,11,20,0.5)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <div className="section-label mb-3">Mistake Analytics</div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h2 className="font-heading font-bold text-white" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)' }}>
                Where your mistakes <span className="gradient-text">live</span>
              </h2>
              <p className="text-white/40 font-body text-sm mt-1">
                {isDemo ? 'Based on demo data.' : `Based on ${data.mistakes.length} analyzed mistakes.`}
              </p>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn-secondary text-sm flex items-center gap-2"
              id="add-my-mistake-btn"
            >
              {showAddForm ? '× Cancel' : '+ Add My Mistake'}
            </button>
          </div>
        </motion.div>

        {/* Add mistake form */}
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card p-5 mb-8"
          >
            <h3 className="font-heading font-semibold text-white mb-4 text-sm">Add a Mistake</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              <div>
                <label className="block text-xs text-white/40 mb-1">Subject</label>
                <select
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  className="w-full rounded-xl px-3 py-2 text-xs font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                >
                  {SUBJECTS.map(s => <option key={s} value={s} style={{ background: '#0D1224' }}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1">Mistake Type</label>
                <select
                  value={form.mistakeType}
                  onChange={e => setForm(f => ({ ...f, mistakeType: e.target.value }))}
                  className="w-full rounded-xl px-3 py-2 text-xs font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                >
                  {MISTAKE_TYPES.map(t => <option key={t} value={t} style={{ background: '#0D1224' }}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1">Concept</label>
                <input
                  type="text"
                  value={form.concept}
                  onChange={e => setForm(f => ({ ...f, concept: e.target.value }))}
                  placeholder="e.g. Linear Equations"
                  className="w-full rounded-xl px-3 py-2 text-xs font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                />
              </div>
              <div>
                <label className="block text-xs text-white/40 mb-1">Severity</label>
                <select
                  value={form.severity}
                  onChange={e => setForm(f => ({ ...f, severity: e.target.value as 'low' | 'medium' | 'high' }))}
                  className="w-full rounded-xl px-3 py-2 text-xs font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                >
                  {SEVERITIES.map(s => <option key={s} value={s} style={{ background: '#0D1224' }}>{s}</option>)}
                </select>
              </div>
            </div>
            <button
              onClick={handleAddMistake}
              className="btn-primary text-sm py-2.5 px-6"
              id="save-mistake-btn"
            >
              Save Mistake
            </button>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Bar chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <h3 className="font-heading font-semibold text-white/60 text-xs uppercase tracking-widest mb-6">
              Mistake Distribution
            </h3>
            <div className="space-y-4">
              {distribution.map((item, i) => (
                <motion.div
                  key={item.type}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-white/80 text-sm font-body">{item.type}</span>
                      <span className="font-heading font-bold text-sm" style={{ color: item.color }}>{item.pct}%</span>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        className="progress-fill"
                        style={{ background: `linear-gradient(to right, ${item.color}80, ${item.color})` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 + 0.2, ease: [0.4, 0, 0.2, 1] }}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-5"
            >
              <div className="text-xs text-cp-violet-glow font-body uppercase tracking-wide mb-3">AI Pattern</div>
              <div className="space-y-3">
                <div>
                  <div className="text-white/40 text-xs font-body mb-1">Biggest pattern</div>
                  <div className="font-heading font-bold text-white">{biggest?.type}</div>
                </div>
                <div>
                  <div className="text-white/40 text-xs font-body mb-1">Most affected</div>
                  <div className="font-heading font-bold text-white">{mostAffected}</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-card p-5 flex-1"
              style={{ borderColor: 'rgba(34,211,238,0.2)' }}
            >
              <div className="text-xs text-cp-cyan font-body uppercase tracking-wide mb-3">AI Recommendation</div>
              <p className="text-white/70 text-sm font-body leading-relaxed">
                Slow down during the final calculation and spend 2 minutes checking your answer before moving on. A single verification habit can cut your error rate significantly.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="glass-card p-4 text-center"
            >
              <div className="font-heading font-bold text-4xl gradient-text mb-1">{data.mistakes.length}</div>
              <div className="text-white/40 text-xs font-body uppercase tracking-wide">Mistakes Analyzed</div>
              <div className="text-cp-green text-xs font-body mt-1">= {data.mistakes.length} lessons learned</div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
