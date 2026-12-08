import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SURPRISE_CONTENT } from '../data/content';

const BURST_SYMBOLS = ['❤️', '✨', '🌸', '🌷', '⭐', '💮', '🩷', '🌼'];

export default function SurpriseSection() {
  const [revealed, setRevealed] = useState(false);
  const [burstSeed, setBurstSeed] = useState(0);

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, idx) => {
        const angle = (idx / 28) * Math.PI * 2;
        const distance = 90 + (idx % 5) * 42;
        return {
          id: `${burstSeed}-${idx}`,
          symbol: BURST_SYMBOLS[idx % BURST_SYMBOLS.length],
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 30,
          delay: (idx % 6) * 0.05,
          duration: 1.9 + (idx % 4) * 0.45,
          size: 18 + (idx % 3) * 6,
        };
      }),
    [burstSeed]
  );

  const handleTrigger = () => {
    setRevealed(true);
    setBurstSeed((s) => s + 1);
  };

  return (
    <section id="surprise" className="section-padding">
      <div className="container">
        <div
          className="glass-card"
          style={{
            maxWidth: '780px',
            margin: '0 auto',
            padding: 'clamp(2.4rem, 6vw, 4rem) clamp(1.5rem, 5vw, 3rem)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            background:
              'radial-gradient(circle at 50% 0%, rgba(250, 220, 228, 0.55), rgba(233, 224, 248, 0.55) 55%, rgba(255, 252, 249, 0.9))',
          }}
        >
          {/* Floating particles burst when clicked */}
          <AnimatePresence>
            {revealed && (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {particles.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ x: 0, y: 10, opacity: 0, scale: 0.4, rotate: 0 }}
                    animate={{
                      x: [0, p.x * 0.7, p.x],
                      y: [10, p.y - 30, p.y - 90],
                      opacity: [0, 1, 0.9, 0],
                      scale: [0.5, 1.2, 0.95],
                      rotate: [0, 140],
                    }}
                    transition={{
                      duration: p.duration,
                      delay: p.delay,
                      ease: 'easeOut',
                    }}
                    style={{
                      position: 'absolute',
                      fontSize: p.size,
                    }}
                  >
                    {p.symbol}
                  </motion.span>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Ambient floating flowers & hearts once opened */}
          {revealed && (
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
              }}
            >
              {['🌸', '✨', '🩷', '⭐', '🌷', '🌸'].map((sym, i) => (
                <motion.span
                  key={i}
                  animate={{
                    y: ['105%', '-15%'],
                    x: [0, i % 2 === 0 ? 18 : -18, 0],
                    opacity: [0, 0.75, 0],
                    rotate: [0, 180],
                  }}
                  transition={{
                    duration: 5.5 + i * 0.8,
                    delay: i * 0.65,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{
                    position: 'absolute',
                    left: `${12 + i * 15}%`,
                    fontSize: '1.25rem',
                  }}
                >
                  {sym}
                </motion.span>
              ))}
            </div>
          )}

          <motion.button
            type="button"
            onClick={handleTrigger}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary"
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '1rem 2.1rem',
              fontSize: '1.05rem',
            }}
          >
            <Sparkles size={18} />
            {revealed ? SURPRISE_CONTENT.revealedLabel : SURPRISE_CONTENT.buttonLabel}
          </motion.button>

          <AnimatePresence>
            {revealed && (
              <motion.div
                initial={{ opacity: 0, y: 22, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  marginTop: '2.2rem',
                  padding: 'clamp(1.4rem, 4vw, 2.2rem)',
                  borderRadius: '22px',
                  background: 'rgba(255, 255, 255, 0.82)',
                  border: '1px solid rgba(226, 178, 196, 0.45)',
                  boxShadow: '0 14px 34px -14px rgba(158, 67, 95, 0.2)',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <span className="eyebrow" style={{ marginBottom: '1rem' }}>
                  {SURPRISE_CONTENT.birthdayBanner}
                </span>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {SURPRISE_CONTENT.paragraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + idx * 0.25, duration: 0.6 }}
                      style={{
                        fontFamily: idx === 0 ? 'var(--font-serif)' : 'var(--font-sans)',
                        fontSize:
                          idx === 0
                            ? 'clamp(1.35rem, 3vw, 1.75rem)'
                            : 'clamp(1rem, 1.8vw, 1.1rem)',
                        fontWeight: idx === 0 ? 600 : 400,
                        color: idx === 0 ? 'var(--rose-deep)' : 'var(--text-primary)',
                        lineHeight: 1.7,
                      }}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.05, duration: 0.6 }}
                  style={{
                    marginTop: '1.15rem',
                    paddingTop: '1rem',
                    borderTop: '1px dashed rgba(201, 100, 128, 0.28)',
                    fontFamily: 'var(--font-script)',
                    fontSize: 'clamp(1.3rem, 2.5vw, 1.55rem)',
                    color: 'var(--rose-deep)',
                  }}
                >
                  {SURPRISE_CONTENT.extraWish}
                </motion.p>

                <div style={{ marginTop: '1.35rem' }}>
                  <button
                    type="button"
                    onClick={handleTrigger}
                    className="btn-soft"
                    style={{ fontSize: '0.84rem' }}
                  >
                    Tap for More Floating Hearts & Flowers 🌸
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
