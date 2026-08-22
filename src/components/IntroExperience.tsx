import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroExperienceProps {
  onComplete: () => void;
}

interface Book {
  id: number;
  subject: string;
  color: string;
  accent: string;
  symbol: string;
  orbitRadius: number;
  orbitDuration: number;
  startAngle: number;
  tiltX: number;
  tiltZ: number;
  size: { w: number; h: number };
}

const BOOKS: Book[] = [
  { id: 1, subject: 'Physics', color: '#1a2847', accent: '#22D3EE', symbol: 'φ', orbitRadius: 160, orbitDuration: 18, startAngle: 0, tiltX: 20, tiltZ: -15, size: { w: 52, h: 68 } },
  { id: 2, subject: 'Mathematics', color: '#1a1a3a', accent: '#8B5CF6', symbol: 'π', orbitRadius: 200, orbitDuration: 25, startAngle: 72, tiltX: -15, tiltZ: 20, size: { w: 48, h: 64 } },
  { id: 3, subject: 'Computer Science', color: '#0d2318', accent: '#10B981', symbol: '{ }', orbitRadius: 180, orbitDuration: 22, startAngle: 144, tiltX: 25, tiltZ: 10, size: { w: 55, h: 70 } },
  { id: 4, subject: 'Chemistry', color: '#2a1a1a', accent: '#F59E0B', symbol: '⚗', orbitRadius: 220, orbitDuration: 28, startAngle: 216, tiltX: -20, tiltZ: -10, size: { w: 50, h: 66 } },
  { id: 5, subject: 'English', color: '#1a1a2a', accent: '#F43F5E', symbol: '❝', orbitRadius: 190, orbitDuration: 20, startAngle: 288, tiltX: 10, tiltZ: 25, size: { w: 46, h: 62 } },
];

const PHASES = ['orb', 'books', 'slowdown', 'title', 'tagline', 'cta'] as const;
type Phase = typeof PHASES[number];

export default function IntroExperience({ onComplete }: IntroExperienceProps) {
  const [phase, setPhase] = useState<Phase>('orb');
  const [orbBright, setOrbBright] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const addTimeout = (fn: () => void, ms: number) => {
    const t = setTimeout(fn, ms);
    timeoutsRef.current.push(t);
    return t;
  };

  useEffect(() => {
    const t1 = addTimeout(() => setPhase('books'), 600);
    const t2 = addTimeout(() => setShowSkip(true), 1500);
    const t3 = addTimeout(() => setPhase('slowdown'), 3500);
    const t4 = addTimeout(() => setOrbBright(true), 4200);
    const t5 = addTimeout(() => setPhase('title'), 4800);
    const t6 = addTimeout(() => setPhase('tagline'), 6200);
    const t7 = addTimeout(() => setPhase('cta'), 7200);

    return () => {
      [t1, t2, t3, t4, t5, t6, t7].forEach(clearTimeout);
    };
  }, []);

  const isBooks = phase !== 'orb';
  const isSlowdown = ['slowdown', 'title', 'tagline', 'cta'].includes(phase);
  const showTitle = ['title', 'tagline', 'cta'].includes(phase);
  const showTagline = ['tagline', 'cta'].includes(phase);
  const showCta = phase === 'cta';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" style={{ background: '#030508' }}>
      {/* Atmospheric radial glow */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124,58,237,0.08) 0%, transparent 70%)',
          opacity: isBooks ? 1 : 0,
        }}
      />

      {/* Particle field */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? '#8B5CF6' : i % 3 === 1 ? '#22D3EE' : '#A78BFA',
              opacity: Math.random() * 0.4 + 0.1,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* ORBITAL SYSTEM */}
      <div className="relative flex items-center justify-center" style={{ width: 500, height: 500 }}>
        {/* Orbit rings */}
        {isBooks && (
          <>
            {[160, 180, 200, 220].map((r, i) => (
              <motion.div
                key={r}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: isSlowdown ? 0.03 : 0.06, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 1 }}
                className="absolute border border-white/10 rounded-full"
                style={{ width: r * 2, height: r * 2 * 0.3, borderRadius: '50%', transform: 'perspective(600px) rotateX(75deg)' }}
              />
            ))}
          </>
        )}

        {/* BOOKS */}
        <AnimatePresence>
          {isBooks && BOOKS.map((book) => (
            <OrbitingBook
              key={book.id}
              book={book}
              isSlowdown={isSlowdown}
            />
          ))}
        </AnimatePresence>

        {/* AI ORB — CENTER */}
        <motion.div
          className="absolute z-10"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Outer glow rings */}
          {[120, 90, 70].map((size, i) => (
            <motion.div
              key={size}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                border: `1px solid rgba(124,58,237,${0.2 - i * 0.05})`,
                boxShadow: `0 0 ${40 - i * 10}px rgba(124,58,237,${0.15 - i * 0.03})`,
              }}
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.5,
              }}
            />
          ))}

          {/* Core orb */}
          <motion.div
            className="relative flex items-center justify-center"
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: orbBright
                ? 'radial-gradient(circle at 35% 35%, #C4B5FD, #8B5CF6, #4C1D95)'
                : 'radial-gradient(circle at 35% 35%, #A78BFA, #7C3AED, #3B0764)',
            }}
            animate={{
              boxShadow: orbBright
                ? ['0 0 40px rgba(124,58,237,0.8), 0 0 80px rgba(124,58,237,0.4), 0 0 120px rgba(124,58,237,0.2)',
                   '0 0 60px rgba(124,58,237,1), 0 0 120px rgba(124,58,237,0.6), 0 0 180px rgba(124,58,237,0.3)',
                   '0 0 40px rgba(124,58,237,0.8), 0 0 80px rgba(124,58,237,0.4), 0 0 120px rgba(124,58,237,0.2)']
                : ['0 0 20px rgba(124,58,237,0.4)', '0 0 40px rgba(124,58,237,0.7)', '0 0 20px rgba(124,58,237,0.4)'],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Inner highlight */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), transparent 60%)' }}
            />
            {/* AI symbol */}
            <span
              className="relative z-10 font-heading font-bold text-white/90"
              style={{ fontSize: 18, letterSpacing: -0.5 }}
            >
              AI
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* TEXT OVERLAY */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-24 gap-3 pointer-events-none">
        <AnimatePresence>
          {showTitle && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="flex items-baseline gap-2"
            >
              <span
                className="font-heading font-bold text-white"
                style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', letterSpacing: -2 }}
              >
                CampusPulse
              </span>
              <motion.span
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="font-heading font-bold gradient-text"
                style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
              >
                AI
              </motion.span>
            </motion.div>
          )}

          {showTagline && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-white/50 font-body tracking-widest text-sm uppercase"
            >
              Understand. Improve. Grow.
            </motion.p>
          )}

          {showCta && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              onClick={onComplete}
              className="pointer-events-auto mt-4 btn-primary flex items-center gap-2 text-base"
              style={{ fontSize: '1rem', padding: '0.9rem 2rem', borderRadius: 14 }}
            >
              Enter CampusPulse
              <span style={{ fontSize: 18 }}>→</span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* SKIP BUTTON */}
      <AnimatePresence>
        {showSkip && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onComplete}
            className="fixed top-6 right-6 z-50 text-white/30 hover:text-white/70 text-sm font-body transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5"
          >
            Skip intro ↗
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

// ================================================
// ORBITING BOOK COMPONENT
// ================================================
function OrbitingBook({ book, isSlowdown }: { book: Book; isSlowdown: boolean }) {
  const duration = isSlowdown ? book.orbitDuration * 3 : book.orbitDuration;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="absolute"
      style={{
        width: book.size.w,
        height: book.size.h,
        top: '50%',
        left: '50%',
        marginTop: -book.size.h / 2,
        marginLeft: -book.size.w / 2,
        animation: `orbitBook3D ${duration}s linear infinite`,
        '--orbit-radius': `${book.orbitRadius}px`,
        '--orbit-duration': `${duration}s`,
        '--start-angle': `${book.startAngle}deg`,
        '--tilt-x': `${book.tiltX}deg`,
        '--tilt-z': `${book.tiltZ}deg`,
      } as React.CSSProperties}
    >
      <BookShape book={book} />
    </motion.div>
  );
}

// Inline CSS for orbit animation
const orbitStyle = document.createElement('style');
orbitStyle.textContent = `
@keyframes orbitBook3D {
  from {
    transform: rotate(var(--start-angle)) translateX(var(--orbit-radius)) rotate(calc(-1 * var(--start-angle))) perspective(400px) rotateX(var(--tilt-x)) rotateZ(var(--tilt-z));
  }
  to {
    transform: rotate(calc(var(--start-angle) + 360deg)) translateX(var(--orbit-radius)) rotate(calc(-1 * (var(--start-angle) + 360deg))) perspective(400px) rotateX(var(--tilt-x)) rotateZ(var(--tilt-z));
  }
}
`;
if (typeof document !== 'undefined') {
  document.head.appendChild(orbitStyle);
}

function BookShape({ book }: { book: Book }) {
  return (
    <div
      className="relative w-full h-full rounded-sm overflow-hidden flex flex-col"
      style={{
        background: `linear-gradient(145deg, ${book.color}, ${book.color}dd)`,
        border: `1px solid ${book.accent}30`,
        boxShadow: `0 4px 20px rgba(0,0,0,0.5), inset 0 1px 0 ${book.accent}20, 0 0 15px ${book.accent}15`,
      }}
    >
      {/* Spine highlight */}
      <div
        className="absolute left-0 top-0 bottom-0 w-3"
        style={{
          background: `linear-gradient(to right, ${book.accent}40, transparent)`,
          borderRight: `1px solid ${book.accent}20`,
        }}
      />
      {/* Color band */}
      <div
        className="w-full h-1.5 flex-shrink-0"
        style={{ background: book.accent, opacity: 0.7 }}
      />
      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center gap-1 px-2">
        <span style={{ fontSize: 20, color: book.accent, opacity: 0.9 }}>{book.symbol}</span>
        <span
          className="text-center font-body font-medium leading-tight"
          style={{ fontSize: 8, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 }}
        >
          {book.subject}
        </span>
      </div>
      {/* Bottom color band */}
      <div className="w-full h-1 flex-shrink-0" style={{ background: book.accent, opacity: 0.3 }} />
      {/* Subtle gloss */}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%)' }}
      />
    </div>
  );
}
