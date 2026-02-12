import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FortuneCookie from '../components/FortuneCookie';
import { useTTS } from '../hooks/useTTS';
import type { FortuneMessage } from '../types';

const fortuneMessages: FortuneMessage[] = [
  { id: 0, message: "You will make a wonderful new friend this week!", korean: "이번 주에 멋진 새 친구를 사귈 거예요!" },
  { id: 1, message: "A great adventure is waiting for you tomorrow.", korean: "멋진 모험이 내일 당신을 기다리고 있어요." },
  { id: 2, message: "You are going to learn something amazing today!", korean: "오늘 놀라운 것을 배우게 될 거예요!" },
  { id: 3, message: "Good things will come to those who are kind.", korean: "친절한 사람에게 좋은 일이 찾아올 거예요." },
  { id: 4, message: "Your hard work is going to pay off very soon!", korean: "당신의 노력이 곧 결실을 맺을 거예요!" },
];

type Phase = 'selecting' | 'cracking' | 'result';

export default function FortuneView() {
  const [phase, setPhase] = useState<Phase>('selecting');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [crackedId, setCrackedId] = useState<number | null>(null);
  const [resultMessage, setResultMessage] = useState<FortuneMessage | null>(null);
  const { speak } = useTTS();

  const handleSelect = useCallback((id: number) => {
    if (phase !== 'selecting') return;

    if (selectedId === id) {
      // Second tap: crack it
      setPhase('cracking');
      setCrackedId(id);

      setTimeout(() => {
        const msg = fortuneMessages[id];
        setResultMessage(msg);
        setPhase('result');
        speak(msg.message);
      }, 800);
    } else {
      setSelectedId(id);
    }
  }, [phase, selectedId, speak]);

  const handleReset = () => {
    setPhase('selecting');
    setSelectedId(null);
    setCrackedId(null);
    setResultMessage(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--color-fortune)',
          textAlign: 'center',
        }}
      >
        {phase === 'selecting' && 'Choose a Fortune Cookie!'}
        {phase === 'cracking' && 'Cracking open...'}
        {phase === 'result' && 'Your Fortune Message'}
      </motion.h2>

      {/* Cookies Row */}
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        {fortuneMessages.map((cookie) => (
          <FortuneCookie
            key={cookie.id}
            id={cookie.id}
            selected={selectedId === cookie.id}
            disabled={phase !== 'selecting' && selectedId !== cookie.id}
            cracked={crackedId === cookie.id}
            onClick={() => handleSelect(cookie.id)}
          />
        ))}
      </div>

      {/* Result Card */}
      <AnimatePresence>
        {phase === 'result' && resultMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              background: 'linear-gradient(135deg, rgba(255,107,53,0.15), rgba(255,107,53,0.05))',
              border: '2px solid var(--color-fortune)',
              borderRadius: 20,
              padding: '2rem 2.5rem',
              maxWidth: 500,
              textAlign: 'center',
              boxShadow: '0 0 40px rgba(255,107,53,0.2)',
            }}
          >
            <p style={{
              fontSize: '1.3rem',
              fontWeight: 600,
              color: 'var(--color-text)',
              lineHeight: 1.6,
              marginBottom: '0.8rem',
            }}>
              "{resultMessage.message}"
            </p>
            <p style={{
              fontSize: '0.9rem',
              color: 'var(--color-text-muted)',
            }}>
              {resultMessage.korean}
            </p>

            <motion.button
              onClick={handleReset}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                marginTop: '1.5rem',
                padding: '0.7rem 2rem',
                borderRadius: 30,
                background: 'var(--color-fortune)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.95rem',
              }}
            >
              Try Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
