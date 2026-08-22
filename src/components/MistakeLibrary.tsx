import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';

interface BookDetail {
  id: string;
  subject: string;
  count: number;
  color: string;
  accent: string;
  icon: string;
  mistakes: string[];
}

const DEMO_BOOKS: BookDetail[] = [
  {
    id: 'physics',
    subject: 'Physics',
    count: 3,
    color: '#0a1a2a',
    accent: '#22D3EE',
    icon: 'φ',
    mistakes: ['Wave Optics — Concept Gap', "Newton's Laws — Formula Misapplication", 'Thermodynamics — Calculation Error'],
  },
  {
    id: 'mathematics',
    subject: 'Mathematics',
    count: 7,
    color: '#1a1a3a',
    accent: '#8B5CF6',
    icon: 'π',
    mistakes: ['Linear Equations — Calculation Error', 'Quadratic Formula — Calculation Error', 'Integration — Concept Gap', 'Trigonometry — Time Pressure', 'Differentiation — Logic Error', 'Probability — Concept Gap', 'Statistics — Careless Error'],
  },
  {
    id: 'cs',
    subject: 'Computer Science',
    count: 2,
    color: '#0a2a1a',
    accent: '#10B981',
    icon: '{}',
    mistakes: ['Recursion — Logic Error', 'Sorting Algorithms — Concept Gap'],
  },
  {
    id: 'chemistry',
    subject: 'Chemistry',
    count: 4,
    color: '#2a1a0a',
    accent: '#F59E0B',
    icon: '⚗',
    mistakes: ['Organic Reactions — Concept Gap', 'Stoichiometry — Careless Error', 'Equilibrium — Formula Misapplication', 'Electrochemistry — Concept Gap'],
  },
];

function BookCard({ book, onClick }: { book: BookDetail; onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -8,
        rotateY: -5,
        rotateX: 3,
        boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${book.accent}25`,
      }}
      onClick={onClick}
      className="book-cover rounded-2xl overflow-hidden flex flex-col text-left w-full h-full"
      style={{
        background: `linear-gradient(145deg, ${book.color}ee, rgba(13,18,36,0.8))`,
        border: `1px solid ${book.accent}25`,
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${book.accent}10`,
        minHeight: 180,
        padding: 0,
        transformStyle: 'preserve-3d',
      }}
      aria-label={`Open ${book.subject} mistake library`}
    >
      {/* Top color band */}
      <div className="h-2 w-full" style={{ background: book.accent, opacity: 0.7 }} />

      {/* Spine */}
      <div
        className="absolute left-0 top-0 bottom-0 w-4"
        style={{
          background: `linear-gradient(to right, ${book.accent}35, transparent)`,
          borderRight: `1px solid ${book.accent}15`,
        }}
      />

      <div className="flex-1 flex flex-col items-center justify-center gap-3 px-4 py-6">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{
            background: `${book.accent}15`,
            border: `1px solid ${book.accent}25`,
            color: book.accent,
          }}
        >
          {book.icon}
        </div>
        <div className="text-center">
          <div className="font-heading font-bold text-white text-sm">{book.subject}</div>
          <div className="font-heading font-bold text-3xl mt-1" style={{ color: book.accent }}>
            {book.count}
          </div>
          <div className="text-white/40 text-xs font-body">analyzed mistakes</div>
        </div>
      </div>

      {/* Bottom */}
      <div className="h-1 w-full" style={{ background: book.accent, opacity: 0.3 }} />

      {/* Gloss */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 40%)' }}
      />

      {/* Hover hint */}
      <div className="absolute bottom-3 right-3 text-white/20 text-xs font-body">Tap →</div>
    </motion.button>
  );
}

function BookModal({ book, onClose }: { book: BookDetail; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(3,5,8,0.85)', backdropFilter: 'blur(20px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        className="glass-card p-6 max-w-md w-full"
        style={{ borderColor: `${book.accent}30` }}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`${book.subject} mistake details`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: `${book.accent}15`, color: book.accent }}
            >
              {book.icon}
            </div>
            <div>
              <h3 className="font-heading font-bold text-white">{book.subject}</h3>
              <span className="text-white/40 text-xs font-body">{book.count} mistakes analyzed</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Mistakes list */}
        <div className="space-y-2 mb-5">
          {book.mistakes.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 p-3 rounded-xl"
              style={{ background: `${book.accent}08`, border: `1px solid ${book.accent}15` }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: book.accent }}
              />
              <span className="text-white/75 text-sm font-body">{m}</span>
            </motion.div>
          ))}
        </div>

        <div
          className="p-3 rounded-xl text-sm font-body"
          style={{ background: 'rgba(255,255,255,0.03)', color: 'rgba(255,255,255,0.4)' }}
        >
          ✦ Use MistakeMirror to add a new {book.subject} mistake for analysis.
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function MistakeLibrary() {
  const { data } = useApp();
  const [selectedBook, setSelectedBook] = useState<BookDetail | null>(null);

  // Build books from real data if available
  const books: BookDetail[] = data.mode === 'demo'
    ? DEMO_BOOKS
    : (() => {
        const subjects = ['Mathematics', 'Physics', 'Computer Science', 'Chemistry', 'English'];
        return subjects.map((subject, i) => {
          const subject_mistakes = data.mistakes.filter(m => m.subject === subject);
          const base = DEMO_BOOKS[i % DEMO_BOOKS.length];
          return {
            ...base,
            id: subject.toLowerCase().replace(/\s+/g, '-'),
            subject,
            count: subject_mistakes.length,
            mistakes: subject_mistakes.map(m => `${m.concept} — ${m.mistakeType}`),
          };
        }).filter(b => b.count > 0);
      })();

  const displayBooks = books.length > 0 ? books : DEMO_BOOKS;

  return (
    <section id="mistakelibrary" className="relative py-24 px-4">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 800, height: 400,
          background: 'radial-gradient(ellipse, rgba(124,58,237,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="section-label mb-3">Mistake Library</div>
          <h2
            className="font-heading font-bold text-white mb-3"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}
          >
            My <span className="gradient-text">Mistake Library</span>
          </h2>
          <p className="text-white/40 font-body">
            Every mistake you analyze becomes something you can learn from.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {displayBooks.map(book => (
            <BookCard key={book.id} book={book} onClick={() => setSelectedBook(book)} />
          ))}
        </div>

        {/* Total stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 glass-card p-5 flex flex-wrap gap-6 items-center justify-center"
        >
          <div className="text-center">
            <div className="font-heading font-bold text-3xl gradient-text">
              {displayBooks.reduce((a, b) => a + b.count, 0)}
            </div>
            <div className="text-white/40 text-xs font-body uppercase tracking-wide mt-1">Total Analyzed</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div className="text-center">
            <div className="font-heading font-bold text-3xl text-cp-green">
              {displayBooks.reduce((a, b) => a + b.count, 0)}
            </div>
            <div className="text-white/40 text-xs font-body uppercase tracking-wide mt-1">Lessons Learned</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <p className="text-white/40 text-sm font-body italic max-w-xs text-center">
            "Every mistake in this library is a step forward, not a step back."
          </p>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedBook && (
          <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
