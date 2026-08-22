import { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

export default function FinalHero() {
  const [phase, setPhase] = useState(0);
  const { showToast } = useToast();

  const handleStart = () => {
    document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Your next small win starts now. ✨', 'success', '🚀');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-24">
      {/* Dramatic background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(124,58,237,0.12) 0%, rgba(34,211,238,0.04) 40%, transparent 70%)',
          }}
        />
        {/* Floating orbs */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 200 + i * 80,
              height: 200 + i * 80,
              top: `${20 + i * 10}%`,
              left: `${10 + i * 15}%`,
              background: `radial-gradient(circle, rgba(${i % 2 === 0 ? '124,58,237' : '34,211,238'},0.04) 0%, transparent 70%)`,
              animation: `float ${6 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 0.8}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-3xl mx-auto">
        {/* Quote sequence */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading font-bold text-white mb-4"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 1.2 }}
          >
            Your mistakes aren't setbacks.
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-heading font-bold gradient-text mb-10"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)', lineHeight: 1.2 }}
          >
            They're signals.
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-white/55 font-body max-w-lg mx-auto leading-relaxed"
            style={{ fontSize: '1.1rem' }}
          >
            CampusPulse AI turns those signals
            <br />
            into your next small win.
          </motion.p>
        </motion.div>

        {/* AI orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <div className="relative">
            {[120, 100, 80].map((size, i) => (
              <motion.div
                key={size}
                className="absolute rounded-full border"
                style={{
                  width: size,
                  height: size,
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  borderColor: `rgba(124,58,237,${0.2 - i * 0.05})`,
                }}
                animate={{ scale: [1, 1.06, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.4 }}
              />
            ))}
            <div
              className="w-16 h-16 rounded-full relative"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #C4B5FD, #7C3AED, #4C1D95)',
                boxShadow: '0 0 60px rgba(124,58,237,0.6), 0 0 120px rgba(124,58,237,0.3)',
              }}
            >
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3), transparent)' }}
              />
              <span
                className="absolute inset-0 flex items-center justify-center font-heading font-bold text-white text-xl"
              >
                AI
              </span>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 1.5 }}
          className="flex flex-col items-center gap-4"
        >
          <button
            onClick={handleStart}
            className="btn-primary flex items-center gap-3 text-lg"
            style={{ padding: '1rem 2.5rem', borderRadius: 16, fontSize: '1rem' }}
            id="final-cta-btn"
          >
            <span>🚀</span>
            Start Your Next Small Win →
          </button>
          <p className="text-white/25 text-sm font-body">
            No account needed. No judgment. Just progress.
          </p>
        </motion.div>

        {/* Brand tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2 }}
          className="mt-16 flex items-center justify-center gap-3"
        >
          <div
            className="w-5 h-5 rounded-full"
            style={{
              background: 'radial-gradient(circle, #A78BFA, #7C3AED)',
              boxShadow: '0 0 12px rgba(124,58,237,0.5)',
            }}
          />
          <span className="font-heading font-bold text-white/30 text-sm tracking-wider">
            CampusPulse AI
          </span>
          <span className="text-white/20 font-body text-xs">·</span>
          <span className="text-white/20 font-body text-xs tracking-widest uppercase">
            Understand. Improve. Grow.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
