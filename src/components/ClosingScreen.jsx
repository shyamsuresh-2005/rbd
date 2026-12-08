import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { CLOSING_CONTENT } from '../data/content';

export default function ClosingScreen({ onReplay }) {
  return (
    <footer
      style={{
        padding: 'clamp(4rem, 9vw, 6.5rem) 1.25rem 4.5rem',
        textAlign: 'center',
        position: 'relative',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="container"
        style={{ maxWidth: '720px' }}
      >
        {/* Glowing Sagittarius medallion */}
        <motion.div
          animate={{
            scale: [1, 1.07, 1],
            boxShadow: [
              '0 0 0 0 rgba(216, 114, 142, 0.28)',
              '0 0 0 18px rgba(216, 114, 142, 0)',
              '0 0 0 0 rgba(216, 114, 142, 0)',
            ],
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '74px',
            height: '74px',
            borderRadius: '50%',
            margin: '0 auto 1.6rem',
            display: 'grid',
            placeItems: 'center',
            background: 'linear-gradient(135deg, #f9d4e0, #e3d6f7)',
            color: 'var(--rose-deep)',
            fontSize: '2rem',
            border: '1px solid rgba(201, 100, 128, 0.3)',
          }}
        >
          ♐
        </motion.div>

        <p
          style={{
            marginBottom: '0.75rem',
            fontSize: '0.98rem',
            fontWeight: 500,
            color: 'var(--rose-deep)',
          }}
        >
          {CLOSING_CONTENT.birthdayLine}
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            fontWeight: 600,
            lineHeight: 1.2,
            color: 'var(--text-primary)',
          }}
        >
          {CLOSING_CONTENT.headline}
        </h2>

        <p
          style={{
            marginTop: '1rem',
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(1.45rem, 3vw, 1.85rem)',
            color: 'var(--rose-deep)',
          }}
        >
          {CLOSING_CONTENT.subtext}
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          style={{
            marginTop: '2.25rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
          }}
        >
          <button type="button" onClick={onReplay} className="btn-soft">
            <RotateCcw size={15} />
            {CLOSING_CONTENT.replayLabel}
          </button>
        </motion.div>

        <div
          style={{
            marginTop: '3rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <Sparkles size={13} />
          <span>Crafted especially for Ruba</span>
        </div>
      </motion.div>
    </footer>
  );
}
