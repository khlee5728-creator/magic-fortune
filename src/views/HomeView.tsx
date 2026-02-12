import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import ModeSelector from '../components/ModeSelector';
import StartButton from '../components/StartButton';
import type { ActivityMode } from '../types';

export default function HomeView() {
  const [selectedMode, setSelectedMode] = useState<ActivityMode | null>(null);
  const navigate = useNavigate();

  const handleStart = () => {
    if (selectedMode) {
      navigate(`/${selectedMode}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '1rem',
        padding: '2rem',
      }}
    >
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        style={{
          fontSize: '2.8rem',
          fontWeight: 700,
          textAlign: 'center',
          background: 'linear-gradient(135deg, var(--color-accent), var(--color-primary-light))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem',
        }}
      >
        Magic Fortune English
      </motion.h1>

      <motion.p
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        style={{
          fontSize: '1.1rem',
          color: 'var(--color-text-muted)',
          marginBottom: '2rem',
          textAlign: 'center',
        }}
      >
        Choose an activity to start your magical English journey!
      </motion.p>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <ModeSelector selected={selectedMode} onSelect={setSelectedMode} />
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <StartButton disabled={!selectedMode} onClick={handleStart} />
      </motion.div>
    </motion.div>
  );
}
