import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { useState } from 'react';
import AmbientBackground from './components/AmbientBackground';
import ClosingScreen from './components/ClosingScreen';
import LetterSection from './components/LetterSection';
import OpeningScreen from './components/OpeningScreen';
import ScrollNavigation from './components/ScrollNavigation';
import SurpriseSection from './components/SurpriseSection';

export default function App() {
  const [entered, setEntered] = useState(false);

  const handleEnter = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReplay = () => {
    setEntered(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        <AmbientBackground />

        <AnimatePresence mode="wait">
          {!entered ? (
            <OpeningScreen key="opening" onEnter={handleEnter} />
          ) : (
            <motion.main
              key="main-world"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: 'relative', zIndex: 10, paddingTop: '3.5rem' }}
            >
              <ScrollNavigation />
              <LetterSection />
              <SurpriseSection />
              <ClosingScreen onReplay={handleReplay} />
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
