import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NavigationArea() {
  const navigate = useNavigate();

  return (
    <motion.button
      onClick={() => navigate('/')}
      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: 'absolute',
        top: 20,
        left: 20,
        padding: '0.6rem 1.2rem',
        borderRadius: 12,
        background: 'rgba(255,255,255,0.08)',
        color: 'var(--color-text)',
        fontSize: '0.9rem',
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        backdropFilter: 'blur(10px)',
        zIndex: 10,
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>{'\u2190'}</span> Home
    </motion.button>
  );
}
