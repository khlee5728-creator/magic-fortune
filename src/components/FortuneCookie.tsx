import { motion } from 'framer-motion';

interface FortuneCookieProps {
  id: number;
  selected: boolean;
  disabled: boolean;
  cracked: boolean;
  onClick: () => void;
}

export default function FortuneCookie({ id, selected, disabled, cracked, onClick }: FortuneCookieProps) {
  if (cracked) {
    return (
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.3, 0.8], rotate: [0, 15, -15, 0], opacity: [1, 1, 0.5] }}
        transition={{ duration: 0.6 }}
        style={{
          width: 120,
          height: 120,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '4rem',
          position: 'relative',
        }}
      >
        <motion.span
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 0.4, duration: 0.3 }}
        >
          {'\u{1F960}'}
        </motion.span>
        {/* Crack particles */}
        {[...Array(6)].map((_, i) => (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{
              x: (Math.random() - 0.5) * 100,
              y: (Math.random() - 0.5) * 100,
              opacity: 0,
              scale: 0.3,
            }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              position: 'absolute',
              fontSize: '1.5rem',
            }}
          >
            {'\u2728'}
          </motion.span>
        ))}
      </motion.div>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.15, y: -5 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      animate={selected ? { scale: 1.2, y: -10 } : { scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{
        width: 120,
        height: 120,
        background: 'transparent',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '4rem',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled && !selected ? 0.4 : 1,
        filter: selected ? 'drop-shadow(0 0 20px rgba(255,215,0,0.8))' : 'none',
        position: 'relative',
      }}
      aria-label={`Fortune cookie ${id + 1}`}
    >
      {'\u{1F960}'}
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: -5,
            fontSize: '0.7rem',
            color: 'var(--color-accent)',
            fontWeight: 600,
          }}
        >
          Tap to crack!
        </motion.div>
      )}
    </motion.button>
  );
}
