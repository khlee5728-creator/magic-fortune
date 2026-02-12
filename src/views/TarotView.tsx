import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TarotCard from '../components/TarotCard';
import { useTTS } from '../hooks/useTTS';
import type { TarotSlot } from '../types';

interface CardData {
  id: number;
  name: string;
  readings: Record<TarotSlot, string>;
}

const tarotDeck: CardData[] = [
  { id: 0, name: 'The Star', readings: { past: 'You wished upon a star last night.', present: 'You are shining brightly today!', future: 'You will become a great leader.' } },
  { id: 1, name: 'The Moon', readings: { past: 'You dreamed a beautiful dream.', present: 'You are discovering new things.', future: 'You will travel to amazing places.' } },
  { id: 2, name: 'The Sun', readings: { past: 'You played with your friends yesterday.', present: 'You are feeling happy and warm.', future: 'You will have a wonderful day tomorrow.' } },
  { id: 3, name: 'The Tower', readings: { past: 'You built something incredible before.', present: 'You are growing stronger every day.', future: 'You will overcome any challenge.' } },
  { id: 4, name: 'The World', readings: { past: 'You explored many new places.', present: 'You are learning about the world.', future: 'You will make the world a better place.' } },
  { id: 5, name: 'The Magician', readings: { past: 'You practiced magic tricks last week.', present: 'You are creating something special.', future: 'You will amaze everyone around you.' } },
  { id: 6, name: 'The Hermit', readings: { past: 'You read many books before.', present: 'You are thinking deeply right now.', future: 'You will find the answer you seek.' } },
  { id: 7, name: 'The Wheel', readings: { past: 'Good luck followed you last month.', present: 'Everything is changing for the better.', future: 'You will spin into an exciting adventure.' } },
];

type Phase = 'shuffling' | 'selecting' | 'placing' | 'reading' | 'done';

const slots: TarotSlot[] = ['past', 'present', 'future'];
const slotLabels: Record<TarotSlot, string> = { past: 'Past', present: 'Present', future: 'Future' };
const slotColors: Record<TarotSlot, string> = { past: '#ff6b6b', present: '#ffd93d', future: '#6bcfff' };
const tenseLabels: Record<TarotSlot, string> = { past: 'Past Tense', present: 'Present Tense', future: 'Future Tense' };

export default function TarotView() {
  const [phase, setPhase] = useState<Phase>('shuffling');
  const [deck, setDeck] = useState<CardData[]>([]);
  const [selectedCards, setSelectedCards] = useState<CardData[]>([]);
  const [currentFlip, setCurrentFlip] = useState(-1);
  const [currentReading, setCurrentReading] = useState<{ slot: TarotSlot; text: string } | null>(null);
  const { speak } = useTTS();

  // Shuffle animation
  useEffect(() => {
    const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5).slice(0, 5);
    const timer = setTimeout(() => {
      setDeck(shuffled);
      setPhase('selecting');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectCard = useCallback((card: CardData) => {
    if (phase !== 'selecting') return;
    if (selectedCards.find(c => c.id === card.id)) return;

    const newSelected = [...selectedCards, card];
    setSelectedCards(newSelected);

    if (newSelected.length === 3) {
      setPhase('placing');
      // Start sequential flip
      setTimeout(() => startReading(newSelected), 1000);
    }
  }, [phase, selectedCards]);

  const startReading = async (cards: CardData[]) => {
    setPhase('reading');
    for (let i = 0; i < 3; i++) {
      const slot = slots[i];
      const card = cards[i];
      setCurrentFlip(i);
      const text = card.readings[slot];
      setCurrentReading({ slot, text });
      await speak(text);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
    setCurrentReading(null);
    setPhase('done');
  };

  const handleReset = () => {
    setPhase('shuffling');
    setSelectedCards([]);
    setCurrentFlip(-1);
    setCurrentReading(null);
    const shuffled = [...tarotDeck].sort(() => Math.random() - 0.5).slice(0, 5);
    setTimeout(() => {
      setDeck(shuffled);
      setPhase('selecting');
    }, 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          color: 'var(--color-tarot)',
          textAlign: 'center',
        }}
      >
        {phase === 'shuffling' && 'Shuffling the cards...'}
        {phase === 'selecting' && `Select ${3 - selectedCards.length} more card${3 - selectedCards.length !== 1 ? 's' : ''}!`}
        {phase === 'placing' && 'Placing your cards...'}
        {phase === 'reading' && 'Reading your fortune...'}
        {phase === 'done' && 'Your Reading is Complete!'}
      </motion.h2>

      {/* Shuffle Animation */}
      {phase === 'shuffling' && (
        <motion.div
          style={{ display: 'flex', gap: '0.5rem' }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                repeat: Infinity,
                repeatDelay: 0.5,
              }}
              style={{
                width: 80,
                height: 120,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #3b1f7a, #5b3fa0)',
                border: '2px solid rgba(255,255,255,0.1)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '1.5rem',
                color: 'var(--color-accent)',
              }}
            >
              {'\u2605'}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Card Selection */}
      {(phase === 'selecting') && (
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {deck.map((card) => (
            <TarotCard
              key={card.id}
              id={card.id}
              name={card.name}
              flipped={false}
              selected={!!selectedCards.find(c => c.id === card.id)}
              disabled={!!selectedCards.find(c => c.id === card.id)}
              onClick={() => handleSelectCard(card)}
            />
          ))}
        </div>
      )}

      {/* Placed Cards (Past / Present / Future) */}
      {(phase === 'placing' || phase === 'reading' || phase === 'done') && (
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {selectedCards.map((card, idx) => {
            const slot = slots[idx];
            const isFlipped = idx <= currentFlip;
            return (
              <motion.div
                key={card.id}
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.3, duration: 0.5 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: slotColors[slot],
                  letterSpacing: '0.1em',
                }}>
                  {slotLabels[slot]}
                </span>
                <TarotCard
                  id={card.id}
                  name={card.name}
                  flipped={isFlipped}
                  selected={false}
                  disabled={true}
                  slot={slot}
                  message={isFlipped ? card.readings[slot] : undefined}
                  onClick={() => {}}
                />
                {isFlipped && (
                  <span style={{
                    fontSize: '0.65rem',
                    color: 'var(--color-text-muted)',
                    fontStyle: 'italic',
                  }}>
                    ({tenseLabels[slot]})
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Current Reading Speech Bubble */}
      <AnimatePresence>
        {currentReading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              padding: '1rem 2rem',
              background: `linear-gradient(135deg, ${slotColors[currentReading.slot]}22, ${slotColors[currentReading.slot]}11)`,
              border: `2px solid ${slotColors[currentReading.slot]}`,
              borderRadius: 16,
              maxWidth: 450,
              textAlign: 'center',
            }}
          >
            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: slotColors[currentReading.slot] }}>
              {tenseLabels[currentReading.slot]}
            </span>
            <p style={{
              fontSize: '1.1rem',
              fontWeight: 600,
              color: 'var(--color-text)',
              marginTop: '0.3rem',
              lineHeight: 1.5,
            }}>
              "{currentReading.text}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Try Again */}
      {phase === 'done' && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={handleReset}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            padding: '0.7rem 2rem',
            borderRadius: 30,
            background: 'var(--color-tarot)',
            color: '#fff',
            fontWeight: 600,
            fontSize: '0.95rem',
          }}
        >
          Try Again
        </motion.button>
      )}
    </div>
  );
}
