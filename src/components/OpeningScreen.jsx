import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { OPENING_CONTENT } from '../data/content';

export default function OpeningScreen({ onEnter }) {
  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1.25rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      {/* Decorative soft radial glow behind hero */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: 'min(540px, 86vw)',
          height: 'min(540px, 86vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(250,214,226,0.65) 0%, rgba(233,224,248,0.45) 45%, transparent 72%)',
          filter: 'blur(24px)',
          zIndex: -1,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card"
        style={{
          maxWidth: '680px',
          width: '100%',
          padding: 'clamp(2.4rem, 6vw, 4.2rem) clamp(1.5rem, 5vw, 3.4rem)',
          textAlign: 'center',
          background: 'rgba(255, 252, 249, 0.78)',
          border: '1px solid rgba(226, 178, 196, 0.48)',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="eyebrow"
        >
          <Sparkles size={14} />
          {OPENING_CONTENT.eyebrow}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.8rem, 7vw, 4.6rem)',
            fontWeight: 600,
            lineHeight: 1.08,
            color: 'var(--text-primary)',
            marginBottom: '1.25rem',
          }}
        >
          {OPENING_CONTENT.greeting}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.8 }}
          style={{
            fontSize: 'clamp(1.05rem, 2.3vw, 1.24rem)',
            color: 'var(--text-secondary)',
            maxWidth: '520px',
            margin: '0 auto 1rem',
            lineHeight: 1.75,
          }}
        >
          {OPENING_CONTENT.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          style={{
            fontSize: '0.96rem',
            color: 'var(--rose-deep)',
            background: 'rgba(250, 220, 228, 0.42)',
            border: '1px solid rgba(201, 100, 128, 0.2)',
            borderRadius: '16px',
            padding: '0.75rem 1.1rem',
            maxWidth: '500px',
            margin: '0 auto 2.2rem',
            lineHeight: 1.65,
          }}
        >
          {OPENING_CONTENT.birthdayWish}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          <motion.button
            type="button"
            onClick={onEnter}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            animate={{
              boxShadow: [
                '0 10px 28px -6px rgba(201, 100, 128, 0.42)',
                '0 16px 38px -4px rgba(180, 120, 198, 0.56)',
                '0 10px 28px -6px rgba(201, 100, 128, 0.42)',
              ],
            }}
            transition={{
              boxShadow: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="btn-primary"
            style={{
              padding: '1.05rem 2.25rem',
              fontSize: '1.06rem',
            }}
          >
            <span>{OPENING_CONTENT.ctaLabel}</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              style={{ display: 'inline-flex' }}
            >
              <Heart size={18} fill="currentColor" />
            </motion.span>
          </motion.button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          style={{
            marginTop: '1.6rem',
            fontFamily: 'var(--font-script)',
            fontSize: '1.35rem',
            color: 'var(--rose-accent)',
          }}
        >
          Made quietly, with genuine warmth ♐
        </motion.p>
      </motion.div>
    </motion.section>
  );
}
