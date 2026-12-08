import { motion } from 'framer-motion';
import { useMemo } from 'react';

const STAR_COUNT = 26;
const PETAL_COUNT = 10;

export default function AmbientBackground() {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 96}%`,
        top: `${(i * 53 + 7) % 94}%`,
        size: (i % 3) + 2.5,
        delay: (i % 7) * 0.6,
        duration: 3.2 + (i % 4) * 0.9,
        tint: i % 2 === 0 ? '#eab2c4' : '#c6b5e8',
      })),
    []
  );

  const floatingOrbs = useMemo(
    () => [
      {
        id: 'orb-1',
        size: 320,
        left: '-6%',
        top: '10%',
        color: 'radial-gradient(circle, rgba(250,210,224,0.45) 0%, transparent 70%)',
        duration: 16,
      },
      {
        id: 'orb-2',
        size: 360,
        right: '-8%',
        top: '38%',
        color: 'radial-gradient(circle, rgba(220,206,248,0.45) 0%, transparent 70%)',
        duration: 20,
      },
      {
        id: 'orb-3',
        size: 280,
        left: '15%',
        bottom: '8%',
        color: 'radial-gradient(circle, rgba(246,227,180,0.34) 0%, transparent 70%)',
        duration: 18,
      },
    ],
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: PETAL_COUNT }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 8) % 92}%`,
        delay: i * 1.1,
        duration: 11 + (i % 4) * 2.5,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* Soft pastel drifting aura orbs */}
      {floatingOrbs.map((orb) => (
        <motion.div
          key={orb.id}
          animate={{
            y: [0, -24, 12, 0],
            x: [0, 14, -10, 0],
            scale: [1, 1.06, 0.96, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            left: orb.left,
            right: orb.right,
            top: orb.top,
            bottom: orb.bottom,
            background: orb.color,
            borderRadius: '50%',
            filter: 'blur(20px)',
          }}
        />
      ))}

      {/* Twinkling starlight dots */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          animate={{
            opacity: [0.2, 0.9, 0.25],
            scale: [0.85, 1.35, 0.9],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            borderRadius: '50%',
            backgroundColor: star.tint,
            boxShadow: `0 0 10px ${star.tint}`,
          }}
        />
      ))}

      {/* Subtle drifting four-point sparkles */}
      {sparkles.map((sp) => (
        <motion.div
          key={sp.id}
          initial={{ y: '105vh', opacity: 0, rotate: 0 }}
          animate={{
            y: ['105vh', '-10vh'],
            opacity: [0, 0.65, 0.65, 0],
            rotate: [0, 180],
            x: [0, sp.id % 2 === 0 ? 25 : -25, 0],
          }}
          transition={{
            duration: sp.duration,
            delay: sp.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            position: 'absolute',
            left: sp.left,
            color: sp.id % 2 === 0 ? '#e396ad' : '#b29bd8',
            fontSize: sp.id % 3 === 0 ? '14px' : '10px',
          }}
        >
          ✦
        </motion.div>
      ))}
    </div>
  );
}
