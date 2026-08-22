import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const CATEGORY_COLORS: Record<string, string> = {
  academic: '#8B5CF6',
  wellness: '#10B981',
  social: '#22D3EE',
  planning: '#F59E0B',
};

const CATEGORY_ICONS: Record<string, string> = {
  academic: '📚',
  wellness: '🌿',
  social: '🤝',
  planning: '📋',
};

export default function SmallWins() {
  const { data, toggleSmallWin, addSmallWin } = useApp();
  const { showToast } = useToast();
  const [newText, setNewText] = useState('');
  const [showInput, setShowInput] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const completed = data.smallWins.filter(w => w.completed).length;
  const total = data.smallWins.length;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  const handleToggle = (id: string, wasCompleted: boolean) => {
    toggleSmallWin(id);
    if (!wasCompleted) {
      showToast('Small win completed! 🎉', 'success', '✓');
      if (completed + 1 === total) {
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      }
    }
  };

  const handleAdd = () => {
    if (!newText.trim()) return;
    addSmallWin(newText.trim(), 'academic');
    setNewText('');
    setShowInput(false);
    showToast('Small win added!', 'info', '✨');
  };

  return (
    <section className="relative py-20 px-4">
      {/* Celebration overlay */}
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              className="text-center"
            >
              <div className="text-8xl mb-4">🎉</div>
              <div className="font-heading font-bold text-3xl text-white">All wins completed!</div>
              <div className="text-white/60 font-body mt-2">Incredible momentum. You're doing great.</div>
            </motion.div>
            {/* Particles */}
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  background: ['#8B5CF6', '#22D3EE', '#F59E0B', '#10B981'][i % 4],
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 300,
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{ duration: 1.5, delay: i * 0.05 }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="section-label mb-1">Small Wins</div>
              <h2 className="font-heading font-bold text-white">Today's Small Wins</h2>
            </div>
            <button
              onClick={() => setShowInput(!showInput)}
              className="btn-secondary text-xs py-2 px-4"
              id="add-small-win-btn"
            >
              {showInput ? '× Cancel' : '+ Add Win'}
            </button>
          </div>

          {/* Add input */}
          <AnimatePresence>
            {showInput && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-5 flex gap-2"
              >
                <input
                  type="text"
                  value={newText}
                  onChange={e => setNewText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAdd()}
                  placeholder="e.g. Review Chemistry notes — 20 min"
                  className="flex-1 rounded-xl px-4 py-2.5 text-sm font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                  id="small-win-input"
                  autoFocus
                />
                <button onClick={handleAdd} className="btn-primary text-sm py-2.5 px-4" id="save-small-win">
                  Add
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-white/50 text-xs font-body">{completed} of {total} completed</span>
              <span className="font-heading font-bold text-white">{Math.round(progress)}%</span>
            </div>
            <div className="progress-track" style={{ height: 8 }}>
              <motion.div
                className="progress-fill"
                style={{
                  background: progress === 100
                    ? 'linear-gradient(to right, #10B981, #34D399)'
                    : 'linear-gradient(to right, #7C3AED, #8B5CF6)',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </div>

          {/* Wins list */}
          <div className="space-y-3">
            {data.smallWins.map((win, i) => {
              const color = CATEGORY_COLORS[win.category] || '#8B5CF6';
              const icon = CATEGORY_ICONS[win.category] || '✓';
              return (
                <motion.button
                  key={win.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleToggle(win.id, win.completed)}
                  className="w-full flex items-center gap-3 p-3.5 rounded-xl transition-all text-left group"
                  style={{
                    background: win.completed ? `${color}08` : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${win.completed ? `${color}25` : 'rgba(255,255,255,0.06)'}`,
                  }}
                  id={`small-win-${win.id}`}
                  aria-pressed={win.completed}
                >
                  {/* Checkbox */}
                  <div
                    className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      background: win.completed ? `${color}20` : 'transparent',
                      border: `1.5px solid ${win.completed ? color : 'rgba(255,255,255,0.2)'}`,
                    }}
                  >
                    {win.completed && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-xs font-bold"
                        style={{ color }}
                      >
                        ✓
                      </motion.span>
                    )}
                  </div>

                  {/* Category icon */}
                  <span className="text-sm flex-shrink-0">{icon}</span>

                  {/* Text */}
                  <span
                    className="text-sm font-body flex-1"
                    style={{
                      color: win.completed ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.85)',
                      textDecoration: win.completed ? 'line-through' : 'none',
                    }}
                  >
                    {win.text}
                  </span>

                  {/* Category badge */}
                  <span
                    className="text-xs font-body px-2 py-0.5 rounded-full flex-shrink-0"
                    style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}
                  >
                    {win.category}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom motivation */}
          {completed > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-5 text-center"
            >
              <p className="text-white/30 text-xs font-body italic">
                {completed === total
                  ? '🎉 All wins completed today. Exceptional work.'
                  : `${completed} wins done. Keep going — momentum is building.`}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
