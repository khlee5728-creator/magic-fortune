import { motion } from 'framer-motion';

interface StartButtonProps {
  disabled: boolean;
  onClick: () => void;
}

export default function StartButton({ disabled, onClick }: StartButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      animate={
        disabled
          ? { scale: 1, opacity: 0.4 }
          : { scale: [1, 1.05, 1], opacity: 1 }
      }
      transition={
        disabled
          ? { duration: 0.3 }
          : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
      }
      whileHover={disabled ? {} : { scale: 1.08 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      style={{
        marginTop: '2.5rem',
        padding: '1rem 4rem',
        fontSize: '1.3rem',
        fontWeight: 700,
        borderRadius: 50,
        color: '#fff',
        background: disabled
          ? 'linear-gradient(135deg, #555, #444)'
          : 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
        boxShadow: disabled
          ? 'none'
          : '0 0 30px var(--color-primary-light), 0 4px 15px rgba(108,60,224,0.4)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        filter: disabled ? 'grayscale(1)' : 'none',
        letterSpacing: '0.05em',
      }}
    >
      START
    </motion.button>
  );
}
