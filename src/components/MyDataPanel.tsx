import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'] as const;

export default function MyDataPanel() {
  const { data, setMode, updateMarks, updateWellness } = useApp();
  const { showToast } = useToast();
  const [expanded, setExpanded] = useState(false);
  const [localMarks, setLocalMarks] = useState(data.marks);
  const [localWellness, setLocalWellness] = useState(data.wellness);

  if (data.mode === 'demo') return null;

  const handleSave = () => {
    updateMarks(localMarks);
    updateWellness(localWellness);
    showToast('Your data saved! Dashboard updated.', 'success', '✓');
    setExpanded(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-30 max-w-sm w-full"
    >
      <div
        className="glass rounded-2xl border"
        style={{ borderColor: 'rgba(34,211,238,0.25)' }}
      >
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full p-4 flex items-center justify-between"
          id="my-data-panel-toggle"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-cp-cyan animate-pulse" />
            <span className="font-heading font-semibold text-white text-sm">My Data Mode Active</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-xs">{expanded ? 'Close' : 'Edit'}</span>
            <span className="text-white/40 text-sm">{expanded ? '↓' : '↑'}</span>
          </div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-5">
                {/* Marks */}
                <div>
                  <div className="text-xs text-white/40 font-body uppercase tracking-wide mb-2">Subject Marks (%)</div>
                  <div className="space-y-2">
                    {SUBJECTS.map(s => (
                      <div key={s} className="flex items-center gap-2">
                        <span className="text-white/60 text-xs font-body w-24 flex-shrink-0">{s}</span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={localMarks[s]}
                          onChange={e => setLocalMarks(m => ({ ...m, [s]: parseFloat(e.target.value) || 0 }))}
                          className="flex-1 rounded-lg px-3 py-1.5 text-xs font-body text-white focus:outline-none text-right"
                          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                          aria-label={`${s} mark`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Wellness quick */}
                <div>
                  <div className="text-xs text-white/40 font-body uppercase tracking-wide mb-2">Wellbeing (1–10)</div>
                  <div className="space-y-1.5">
                    {[
                      { key: 'energy' as const, label: 'Energy' },
                      { key: 'mood' as const, label: 'Mood' },
                      { key: 'pressure' as const, label: 'Pressure' },
                      { key: 'social' as const, label: 'Social' },
                      { key: 'rest' as const, label: 'Rest' },
                    ].map(item => (
                      <div key={item.key} className="flex items-center gap-2">
                        <span className="text-white/60 text-xs w-16">{item.label}</span>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={localWellness[item.key]}
                          onChange={e => setLocalWellness(w => ({ ...w, [item.key]: Number(e.target.value) }))}
                          className="flex-1"
                          aria-label={item.label}
                        />
                        <span className="text-cp-violet-glow text-xs w-5 text-right font-heading font-bold">
                          {localWellness[item.key]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    className="btn-primary text-xs py-2.5 flex-1"
                    id="save-my-data"
                  >
                    Save & Update →
                  </button>
                  <button
                    onClick={() => setMode('demo')}
                    className="btn-secondary text-xs py-2.5 px-3"
                    id="back-to-demo"
                  >
                    Demo
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
