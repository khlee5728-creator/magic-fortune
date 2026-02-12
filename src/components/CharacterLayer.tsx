import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Player } from '@lottiefiles/react-lottie-player';

interface CharacterLayerProps {
  onGreetingDone?: () => void;
}

export default function CharacterLayer({ onGreetingDone }: CharacterLayerProps) {
  const playerRef = useRef<Player>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      onGreetingDone?.();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onGreetingDone]);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={isVisible ? { scale: 1, opacity: 1 } : {}}
      transition={{ type: 'spring', stiffness: 200, damping: 15, duration: 0.8 }}
      style={{
        width: 200,
        height: 200,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Player
        ref={playerRef}
        autoplay
        loop
        src="/lottie/fortune-teller.json"
        style={{ width: 200, height: 200 }}
        onEvent={(event) => {
          if (event === 'error') {
            // Lottie file not found - show placeholder
          }
        }}
      />
      {/* Placeholder when Lottie file is not available */}
      <div
        style={{
          position: 'absolute',
          width: 180,
          height: 180,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          fontSize: '5rem',
          boxShadow: '0 0 40px rgba(108,60,224,0.5)',
          pointerEvents: 'none',
        }}
      >
        {'\u{1F52E}'}
      </div>
    </motion.div>
  );
}
