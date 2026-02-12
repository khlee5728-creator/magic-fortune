import { Suspense, lazy, useState, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import NavigationArea from './NavigationArea';
import { useTTS } from '../hooks/useTTS';

const CharacterLayer = lazy(() => import('./CharacterLayer'));

export default function ActivityLayout() {
  const [greetingDone, setGreetingDone] = useState(false);
  const [speechBubble, setSpeechBubble] = useState<string | null>(null);
  const { speak } = useTTS();

  const handleGreetingDone = useCallback(async () => {
    const greeting = "Welcome, young wizard! I am the Fortune Teller. Let me guide you through this magical journey!";
    setSpeechBubble(greeting);
    await speak(greeting);
    setGreetingDone(true);
    setTimeout(() => setSpeechBubble(null), 3000);
  }, [speak]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <NavigationArea />

      {/* Character Area */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginTop: '2rem',
        position: 'relative',
      }}>
        <Suspense fallback={
          <div style={{ width: 200, height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <span style={{ fontSize: '3rem' }}>{'\u2728'}</span>
          </div>
        }>
          <CharacterLayer onGreetingDone={handleGreetingDone} />
        </Suspense>

        {/* Speech Bubble */}
        {speechBubble && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: '0.5rem',
              padding: '1rem 1.5rem',
              background: 'rgba(255,255,255,0.12)',
              backdropFilter: 'blur(10px)',
              borderRadius: 16,
              maxWidth: 400,
              textAlign: 'center',
              fontSize: '0.95rem',
              lineHeight: 1.5,
              color: 'var(--color-text)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
            }}
          >
            {speechBubble}
          </motion.div>
        )}
      </div>

      {/* Activity Content */}
      <div style={{
        flex: 1,
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1rem 2rem',
      }}>
        {greetingDone ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ width: '100%', maxWidth: 900 }}
          >
            <Outlet />
          </motion.div>
        ) : (
          <div style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
            {'\u2728'} The Fortune Teller is preparing...
          </div>
        )}
      </div>
    </motion.div>
  );
}
