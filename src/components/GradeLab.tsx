import { useState } from 'react';
import { motion } from 'framer-motion';
import { calculateGrades, calculateRequiredScore } from '../services/ai';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'English'] as const;

export default function GradeLab() {
  const { data, updateMarks } = useApp();
  const { showToast } = useToast();
  const [marks, setMarks] = useState<Record<string, string>>({
    Mathematics: '85',
    Physics: '72',
    Chemistry: '68',
    'Computer Science': '91',
    English: '88',
  });
  const [targetPct, setTargetPct] = useState('80');
  const [currentPct, setCurrentPct] = useState('74');
  const [remainingMarks, setRemainingMarks] = useState('100');
  const [showResults, setShowResults] = useState(false);
  const [showTargetResults, setShowTargetResults] = useState(false);

  const numericMarks = Object.fromEntries(
    Object.entries(marks).map(([k, v]) => [k, parseFloat(v) || 0])
  );
  const gradeResult = calculateGrades(numericMarks);
  const targetResult = calculateRequiredScore(
    parseFloat(currentPct) || 0,
    parseFloat(targetPct) || 0,
    parseFloat(remainingMarks) || 0,
  );

  const handleCalculate = () => {
    setShowResults(true);
    showToast('Grades calculated!', 'success', '✓');
  };

  const handleSaveToProfile = () => {
    const numMarks = Object.fromEntries(
      SUBJECTS.map(s => [s, parseFloat(marks[s]) || 0])
    ) as typeof data.marks;
    updateMarks(numMarks);
    showToast('Marks saved to your profile!', 'success', '✓');
  };

  const gradeColor = (pct: number) =>
    pct >= 85 ? '#10B981' : pct >= 75 ? '#8B5CF6' : pct >= 65 ? '#F59E0B' : '#F43F5E';

  return (
    <section id="gradelab" className="relative py-24 px-4">
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: 500, height: 400,
          background: 'radial-gradient(ellipse at right, rgba(245,158,11,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label mb-3">GradeLab</div>
          <h2 className="font-heading font-bold text-white mb-2" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
            <span className="gradient-text-gold">GradeLab</span>
          </h2>
          <p className="text-white/40 font-body">Your intelligent marks calculator and grade planner.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* TOOL 1: Marks Calculator */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-cp-gold/15 flex items-center justify-center text-cp-gold text-sm">
                📊
              </div>
              <h3 className="font-heading font-semibold text-white">Marks Calculator</h3>
            </div>

            <div className="space-y-3 mb-6">
              {SUBJECTS.map(subject => (
                <div key={subject} className="flex items-center gap-4">
                  <span className="text-white/60 text-sm font-body w-36 flex-shrink-0">{subject}</span>
                  <div className="flex-1 relative">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={marks[subject] || ''}
                      onChange={e => setMarks(m => ({ ...m, [subject]: e.target.value }))}
                      className="w-full rounded-xl px-4 py-2.5 text-sm font-body text-white text-right focus:outline-none"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(139,92,246,0.2)',
                      }}
                      id={`grade-${subject.replace(/\s+/g, '-').toLowerCase()}`}
                      aria-label={`${subject} marks`}
                    />
                  </div>
                  <span className="text-white/30 text-xs font-body w-8">/ 100</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCalculate}
                className="btn-primary flex-1 py-3"
                id="calculate-grades-btn"
              >
                Calculate Grades
              </button>
              <button
                onClick={handleSaveToProfile}
                className="btn-secondary px-4"
                id="save-grades-btn"
                title="Save to profile"
              >
                Save
              </button>
            </div>

            {/* Results */}
            {showResults && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 space-y-3"
              >
                <div
                  className="rounded-2xl p-4"
                  style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)' }}
                >
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="font-heading font-bold text-2xl text-white">{gradeResult.total}</div>
                      <div className="text-white/40 text-xs font-body uppercase tracking-wide">Total</div>
                    </div>
                    <div>
                      <div className="font-heading font-bold text-2xl" style={{ color: gradeColor(gradeResult.percentage) }}>
                        {gradeResult.percentage.toFixed(1)}%
                      </div>
                      <div className="text-white/40 text-xs font-body uppercase tracking-wide">Percentage</div>
                    </div>
                    <div>
                      <div className="font-heading font-bold text-2xl text-cp-gold">{gradeResult.grade}</div>
                      <div className="text-white/40 text-xs font-body uppercase tracking-wide">Grade</div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-1 glass rounded-xl p-3 text-center">
                    <div className="text-cp-green text-xs font-body mb-1">Strongest</div>
                    <div className="font-heading font-semibold text-white text-sm">{gradeResult.strongest[0]}</div>
                    <div className="text-cp-green text-sm font-bold">{gradeResult.strongest[1]}</div>
                  </div>
                  <div className="flex-1 glass rounded-xl p-3 text-center">
                    <div className="text-cp-rose text-xs font-body mb-1">Needs Work</div>
                    <div className="font-heading font-semibold text-white text-sm">{gradeResult.weakest[0]}</div>
                    <div className="text-cp-rose text-sm font-bold">{gradeResult.weakest[1]}</div>
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* TOOL 2: What do I need? */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-cp-cyan/15 flex items-center justify-center text-cp-cyan text-sm">
                🎯
              </div>
              <h3 className="font-heading font-semibold text-white">What do I need?</h3>
            </div>

            <p className="text-white/40 text-xs font-body mb-5">
              Enter your current standing and target to get an estimated score requirement.
            </p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
                  Current Percentage (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={currentPct}
                  onChange={e => setCurrentPct(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                  id="current-pct-input"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
                  Target Percentage (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={targetPct}
                  onChange={e => setTargetPct(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                  id="target-pct-input"
                />
              </div>
              <div>
                <label className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
                  Remaining Assessment Marks Available
                </label>
                <input
                  type="number"
                  min="0"
                  value={remainingMarks}
                  onChange={e => setRemainingMarks(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 text-sm font-body text-white focus:outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(139,92,246,0.2)' }}
                  id="remaining-marks-input"
                />
              </div>
            </div>

            <button
              onClick={() => { setShowTargetResults(true); showToast('Requirement calculated!', 'info', '🎯'); }}
              className="btn-primary w-full py-3"
              style={{ background: 'linear-gradient(135deg, #0891B2, #0E7490)' }}
              id="calculate-required-btn"
            >
              Calculate What I Need →
            </button>

            {showTargetResults && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <div
                  className="rounded-2xl p-5 text-center"
                  style={{
                    background: targetResult.isAchievable ? 'rgba(16,185,129,0.08)' : 'rgba(244,63,94,0.08)',
                    border: `1px solid ${targetResult.isAchievable ? 'rgba(16,185,129,0.25)' : 'rgba(244,63,94,0.25)'}`,
                  }}
                >
                  <div
                    className="font-heading font-bold mb-1"
                    style={{
                      fontSize: 48,
                      color: targetResult.isAchievable ? '#10B981' : '#F43F5E',
                    }}
                  >
                    {targetResult.required}
                  </div>
                  <div className="text-white/50 text-xs font-body mb-3">
                    estimated marks needed from remaining {remainingMarks}
                  </div>
                  <p className="text-white/65 text-xs font-body leading-relaxed">
                    {targetResult.message}
                  </p>
                  <div
                    className="mt-3 text-xs font-body"
                    style={{ color: 'rgba(255,255,255,0.25)' }}
                  >
                    ⚠ This is an estimate based on simplified calculation, not a guaranteed prediction.
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
