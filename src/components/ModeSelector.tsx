import { motion } from 'framer-motion';
import type { ActivityMode } from '../types';

interface ModeSelectorProps {
  selected: ActivityMode | null;
  onSelect: (mode: ActivityMode) => void;
}

const modes: { key: ActivityMode; title: string; emoji: string; color: string; description: string }[] = [
  {
    key: 'fortune',
    title: 'Fortune Cookie',
    emoji: '\u{1F960}',
    color: 'var(--color-fortune)',
    description: 'Crack open a cookie and discover your lucky English message!',
  },
  {
    key: 'tarot',
    title: 'Tarot Card',
    emoji: '\u{1F0CF}',
    color: 'var(--color-tarot)',
    description: 'Draw 3 cards to learn Past, Present & Future tenses!',
  },
];

export default function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  return (
    <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
      {modes.map((mode) => (
        <motion.button
          key={mode.key}
          onClick={() => onSelect(mode.key)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          animate={
            selected === mode.key
              ? { scale: 1.1, border: `4px solid ${mode.color}` }
              : { scale: 1, border: '4px solid transparent' }
          }
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          style={{
            width: 280,
            padding: '2.5rem 2rem',
            borderRadius: 24,
            background: selected === mode.key
              ? `linear-gradient(145deg, ${mode.color}22, ${mode.color}11)`
              : 'var(--color-card-bg)',
            color: 'var(--color-text)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            boxShadow: selected === mode.key
              ? `0 0 30px ${mode.color}44`
              : '0 4px 20px rgba(0,0,0,0.3)',
          }}
        >
          <span style={{ fontSize: '4rem' }}>{mode.emoji}</span>
          <span style={{ fontSize: '1.4rem', fontWeight: 700 }}>{mode.title}</span>
          <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>
            {mode.description}
          </span>
        </motion.button>
      ))}
    </div>
  );
}
