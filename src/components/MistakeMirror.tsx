import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeMistake, MistakeAnalysis } from '../services/ai';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const SUBJECTS = ['Mathematics', 'Physics', 'Computer Science', 'Chemistry', 'English'];

const ANALYSIS_STEPS = [
  'Reading your answer…',
  'Understanding your approach…',
  'Identifying the concept…',
  'Finding the turning point…',
  'Updating your Mistake DNA…',
];

const DEMO_VALUES = {
  subject: 'Mathematics',
  question: 'Solve: 2x + 5 = 15',
  myAnswer: 'x = 4',
  correctAnswer: 'x = 5',
  reasoning: 'I moved 5 to the other side and divided by 2.',
};

const CONFIDENCE_COLORS = { High: '#10B981', Medium: '#F59E0B', Low: '#F43F5E' };
const SEVERITY_COLORS = { low: '#10B981', medium: '#F59E0B', high: '#F43F5E' };
const MISTAKE_TYPE_ICONS: Record<string, string> = {
  'Calculation Error': '⚡',
  'Concept Gap': '💡',
  'Formula Misapplication': '🔢',
  'Logic Error': '🔀',
  'Comprehension Gap': '📖',
};

export default function MistakeMirror() {
  const [form, setForm] = useState(DEMO_VALUES);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [result, setResult] = useState<MistakeAnalysis | null>(null);
  const { addMistake, addSmallWin } = useApp();
  const { showToast } = useToast();

  const handleAnalyze = async () => {
    if (!form.subject || !form.question || !form.myAnswer || !form.correctAnswer) {
      showToast('Please fill in all required fields.', 'warning', '⚠️');
      return;
    }

    setResult(null);
    setAnalyzing(true);
    setCurrentStep(0);

    // Step through analysis phases
    const stepDelay = 700;
    for (let i = 1; i < ANALYSIS_STEPS.length; i++) {
      await new Promise(resolve => setTimeout(resolve, stepDelay));
      setCurrentStep(i);
    }

    const analysis = await analyzeMistake(
      form.subject, form.question, form.myAnswer, form.correctAnswer, form.reasoning
    );

    setResult(analysis);
    setAnalyzing(false);
    setCurrentStep(-1);

    // Add to mistake library
    addMistake({
      subject: form.subject,
      mistakeType: analysis.mistakeType,
      concept: analysis.concept,
      severity: analysis.severity,
    });

    showToast('Mistake analyzed! Added to your library.', 'success', '✨');
  };

  const handlePractice = () => {
    if (!result) return;
    addSmallWin(`Practice ${result.practiceCount} ${result.concept} questions`, 'academic');
    showToast(`${result.practiceCount} practice questions queued!`, 'success', '🎯');
  };

  const handleLoadDemo = () => {
    setForm(DEMO_VALUES);
    setResult(null);
    showToast('Demo mistake loaded.', 'info', '✨');
  };

  return (
    <section id="mistakemirror" className="relative py-24 px-4">
      {/* Dramatic background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2"
          style={{
            width: 1000, height: 600,
            background: 'radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 65%)',
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(139,92,246,0.3)' }}
          >
            <span className="text-cp-violet-glow text-xs font-body font-medium tracking-widest uppercase">Hero Feature</span>
          </div>
          <h2
            className="font-heading font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}
          >
            <span className="gradient-text">MistakeMirror</span> AI
          </h2>
          <p className="text-white/50 font-body text-lg max-w-xl mx-auto leading-relaxed">
            Your mistakes are data. Turn them into progress.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* INPUT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-heading font-semibold text-white">Analyze My Mistake</h3>
              <button
                onClick={handleLoadDemo}
                className="text-xs text-cp-violet-glow hover:text-white border border-cp-violet/30 px-3 py-1.5 rounded-lg hover:bg-cp-violet/10 transition-all font-body"
                id="load-demo-mistake"
              >
                Load Demo →
              </button>
            </div>

            <div className="space-y-4">
              {/* Subject */}
              <div>
                <label className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
                  Subject
                </label>
                <select
                  value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                  className="w-full rounded-xl px-4 py-3 text-sm font-body text-white appearance-none cursor-pointer transition-all focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                  aria-label="Select subject"
                  id="mistake-subject"
                >
                  {SUBJECTS.map(s => <option key={s} value={s} style={{ background: '#0D1224' }}>{s}</option>)}
                </select>
              </div>

              {/* Question */}
              <InputField
                label="Question"
                value={form.question}
                onChange={v => setForm(f => ({ ...f, question: v }))}
                placeholder="What was the question?"
                id="mistake-question"
              />

              <div className="grid grid-cols-2 gap-3">
                <InputField
                  label="My Answer"
                  value={form.myAnswer}
                  onChange={v => setForm(f => ({ ...f, myAnswer: v }))}
                  placeholder="What I wrote"
                  id="mistake-my-answer"
                />
                <InputField
                  label="Correct Answer"
                  value={form.correctAnswer}
                  onChange={v => setForm(f => ({ ...f, correctAnswer: v }))}
                  placeholder="What it should be"
                  id="mistake-correct-answer"
                />
              </div>

              <div>
                <label className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
                  My Reasoning
                </label>
                <textarea
                  value={form.reasoning}
                  onChange={e => setForm(f => ({ ...f, reasoning: e.target.value }))}
                  placeholder="How did I think through this?"
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 text-sm font-body text-white resize-none transition-all focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(139,92,246,0.2)',
                  }}
                  id="mistake-reasoning"
                  aria-label="My reasoning"
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={analyzing}
                className="btn-primary w-full flex items-center justify-center gap-2 py-3.5"
                id="analyze-mistake-btn"
                aria-busy={analyzing}
              >
                {analyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Analyzing…</span>
                  </>
                ) : (
                  <>
                    <span>✨</span>
                    <span>Analyze My Mistake</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* ANALYSIS PANEL */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card p-6 min-h-[400px] flex flex-col"
          >
            <AnimatePresence mode="wait">
              {/* Idle state */}
              {!analyzing && !result && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-4"
                >
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                    style={{
                      background: 'radial-gradient(circle, rgba(139,92,246,0.2), rgba(124,58,237,0.1))',
                      border: '1px solid rgba(139,92,246,0.3)',
                    }}
                  >
                    🪞
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-white mb-2">Ready to Analyze</h4>
                    <p className="text-white/40 text-sm font-body max-w-xs">
                      Fill in your mistake details and hit analyze. The AI will identify exactly where the thinking shifted.
                    </p>
                  </div>
                  <div className="text-xs text-white/20 font-body mt-4">
                    Powered by CampusPulse AI Engine
                  </div>
                </motion.div>
              )}

              {/* Analyzing steps */}
              {analyzing && (
                <motion.div
                  key="analyzing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex-1 flex flex-col gap-4 justify-center"
                >
                  {/* AI orb */}
                  <div className="flex justify-center mb-4">
                    <motion.div
                      className="relative"
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div
                        className="w-16 h-16 rounded-full"
                        style={{
                          background: 'radial-gradient(circle at 35% 35%, #C4B5FD, #7C3AED)',
                          boxShadow: '0 0 40px rgba(124,58,237,0.6), 0 0 80px rgba(124,58,237,0.3)',
                        }}
                      />
                      <div className="absolute inset-0 rounded-full" style={{
                        background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), transparent)',
                      }} />
                    </motion.div>
                  </div>

                  <div className="space-y-3">
                    {ANALYSIS_STEPS.map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{
                          opacity: i <= currentStep ? 1 : 0.2,
                          x: 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-3"
                      >
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                          style={{
                            background: i < currentStep
                              ? 'rgba(16,185,129,0.2)'
                              : i === currentStep
                              ? 'rgba(139,92,246,0.3)'
                              : 'rgba(255,255,255,0.05)',
                            border: i <= currentStep
                              ? `1px solid ${i < currentStep ? '#10B981' : '#8B5CF6'}40`
                              : '1px solid rgba(255,255,255,0.1)',
                          }}
                        >
                          {i < currentStep ? '✓' : i === currentStep ? (
                            <div className="w-2 h-2 rounded-full bg-cp-violet-bright animate-pulse" />
                          ) : ''}
                        </div>
                        <span
                          className="text-sm font-body"
                          style={{ color: i <= currentStep ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.2)' }}
                        >
                          {step}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Result */}
              {!analyzing && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex-1 flex flex-col gap-4 overflow-y-auto"
                >
                  {/* Type badge row */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-heading font-semibold"
                      style={{
                        background: 'rgba(139,92,246,0.15)',
                        border: '1px solid rgba(139,92,246,0.3)',
                        color: '#C4B5FD',
                      }}
                    >
                      {MISTAKE_TYPE_ICONS[result.mistakeType] || '⚡'} {result.mistakeType}
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-heading font-semibold"
                      style={{
                        background: `${CONFIDENCE_COLORS[result.confidence]}15`,
                        border: `1px solid ${CONFIDENCE_COLORS[result.confidence]}30`,
                        color: CONFIDENCE_COLORS[result.confidence],
                      }}
                    >
                      {result.confidence} Confidence
                    </span>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-heading font-semibold"
                      style={{
                        background: 'rgba(34,211,238,0.1)',
                        border: '1px solid rgba(34,211,238,0.2)',
                        color: '#22D3EE',
                      }}
                    >
                      {result.concept}
                    </span>
                  </div>

                  <ResultBlock title="What happened?" color="#8B5CF6">
                    <p className="text-white/75 text-sm font-body leading-relaxed">{result.explanation}</p>
                  </ResultBlock>

                  <ResultBlock title="How to avoid it" color="#22D3EE">
                    <p className="text-white/75 text-sm font-body leading-relaxed">{result.prevention}</p>
                  </ResultBlock>

                  <ResultBlock title="🎯 Practice recommendation" color="#F59E0B">
                    <p className="text-white/75 text-sm font-body leading-relaxed mb-3">{result.recommendation}</p>
                    <button
                      onClick={handlePractice}
                      className="btn-primary text-sm py-2.5 w-full"
                      id="practice-concept-btn"
                      style={{ fontSize: '0.8rem' }}
                    >
                      Practice This Concept → {result.practiceCount} Questions
                    </button>
                  </ResultBlock>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InputField({ label, value, onChange, placeholder, id }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  id: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs text-white/50 font-body mb-2 uppercase tracking-wide">
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl px-4 py-3 text-sm font-body text-white transition-all focus:outline-none"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(139,92,246,0.2)',
        }}
      />
    </div>
  );
}

function ResultBlock({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div
      className="rounded-2xl p-4"
      style={{
        background: `${color}08`,
        border: `1px solid ${color}20`,
      }}
    >
      <h4 className="text-xs font-heading font-semibold mb-2 uppercase tracking-wide" style={{ color }}>
        {title}
      </h4>
      {children}
    </div>
  );
}
