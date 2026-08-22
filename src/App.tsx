import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import IntroExperience from './components/IntroExperience';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AcademicPulse from './components/AcademicPulse';
import LearningDNA from './components/LearningDNA';
import MistakeMirror from './components/MistakeMirror';
import MistakeAnalytics from './components/MistakeAnalytics';
import GradeLab from './components/GradeLab';
import MindSpace from './components/MindSpace';
import CampusConnect from './components/CampusConnect';
import FutureYou from './components/FutureYou';
import MistakeLibrary from './components/MistakeLibrary';
import PatternInsights from './components/PatternInsights';
import SmallWins from './components/SmallWins';
import FinalHero from './components/FinalHero';
import MyDataPanel from './components/MyDataPanel';

function AppContent() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!introDone && (
          <IntroExperience onComplete={() => setIntroDone(true)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {introDone && (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Background global glows */}
            <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
              <div
                className="absolute"
                style={{
                  top: '10%', left: '5%',
                  width: 800, height: 600,
                  background: 'radial-gradient(ellipse, rgba(124,58,237,0.04) 0%, transparent 70%)',
                }}
              />
              <div
                className="absolute"
                style={{
                  bottom: '20%', right: '5%',
                  width: 600, height: 500,
                  background: 'radial-gradient(ellipse, rgba(34,211,238,0.03) 0%, transparent 70%)',
                }}
              />
            </div>

            <div className="relative z-10">
              <Navbar />
              <main>
                <Hero />
                <AcademicPulse />
                <LearningDNA />
                <MistakeMirror />
                <MistakeAnalytics />
                <GradeLab />
                <MindSpace />
                <CampusConnect />
                <FutureYou />
                <MistakeLibrary />
                <PatternInsights />
                <SmallWins />
                <FinalHero />
              </main>
              <MyDataPanel />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AppProvider>
  );
}
