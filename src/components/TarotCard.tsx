import { motion } from 'framer-motion';
import type { TarotSlot } from '../types';

interface TarotCardProps {
  id: number;
  name: string;
  flipped: boolean;
  selected: boolean;
  disabled: boolean;
  slot?: TarotSlot;
  message?: string;
  onClick: () => void;
}

const slotLabels: Record<TarotSlot, string> = {
  past: 'PAST',
  present: 'PRESENT',
  future: 'FUTURE',
};

const slotColors: Record<TarotSlot, string> = {
  past: '#ff6b6b',
  present: '#ffd93d',
  future: '#6bcfff',
};

const cardSymbols = ['\u2605', '\u263D', '\u2609', '\u2606', '\u2726', '\u2727', '\u2736', '\u2742'];

export default function TarotCard({ id, name, flipped, selected, disabled, slot, message, onClick }: TarotCardProps) {
  const symbol = cardSymbols[id % cardSymbols.length];

  return (
    <motion.div
      style={{ perspective: 800, cursor: disabled ? 'default' : 'pointer' }}
      onClick={disabled ? undefined : onClick}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        whileHover={!disabled && !flipped ? { scale: 1.05, y: -8 } : {}}
        style={{
          width: 140,
          height: 210,
          position: 'relative',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Back */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            borderRadius: 16,
            background: selected
              ? 'linear-gradient(135deg, var(--color-primary), #8b5cf6)'
              : 'linear-gradient(135deg, #3b1f7a, #5b3fa0)',
            border: selected ? '3px solid var(--color-accent)' : '3px solid rgba(255,255,255,0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: selected
              ? '0 0 25px rgba(168,125,255,0.5)'
              : '0 4px 15px rgba(0,0,0,0.3)',
            opacity: disabled && !selected ? 0.4 : 1,
          }}
        >
          <span style={{ fontSize: '3rem', color: 'var(--color-accent)' }}>{symbol}</span>
          <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            {name}
          </span>
        </div>

        {/* Card Front */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            borderRadius: 16,
            background: slot
              ? `linear-gradient(135deg, ${slotColors[slot]}22, ${slotColors[slot]}44)`
              : 'linear-gradient(135deg, #2d1b4e, #4a2d7a)',
            border: slot ? `3px solid ${slotColors[slot]}` : '3px solid var(--color-primary)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '1rem 0.8rem',
            gap: '0.5rem',
          }}
        >
          {slot && (
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              color: slotColors[slot],
              letterSpacing: '0.1em',
            }}>
              {slotLabels[slot]}
            </span>
          )}
          <span style={{ fontSize: '2rem' }}>{symbol}</span>
          {message && (
            <p style={{
              fontSize: '0.65rem',
              textAlign: 'center',
              color: 'var(--color-text)',
              lineHeight: 1.4,
            }}>
              {message}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
