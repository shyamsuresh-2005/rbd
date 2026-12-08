import { AnimatePresence, motion } from 'framer-motion';
import { Expand, Feather, RotateCcw, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { LETTER_CONTENT } from '../data/content';

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function LetterSection() {
  const [replayKey, setReplayKey] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section id="letter" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="section-header"
        >
          <span className="eyebrow">
            <Feather size={14} />
            {LETTER_CONTENT.eyebrow}
          </span>
          <h2 className="section-title">{LETTER_CONTENT.heading}</h2>
        </motion.div>

        {/* Interactive Birthday Letter Image Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75 }}
          className="glass-card"
          style={{
            maxWidth: '760px',
            margin: '0 auto 2.5rem',
            padding: 'clamp(1rem, 3vw, 1.5rem)',
            background: 'rgba(255, 252, 249, 0.9)',
          }}
        >
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
            style={{
              position: 'relative',
              borderRadius: '18px',
              overflow: 'hidden',
              cursor: 'pointer',
              boxShadow: '0 18px 40px -18px rgba(158, 67, 95, 0.25)',
            }}
          >
            <img
              src={LETTER_CONTENT.cardImage}
              alt="Happy Birthday Ruba handwritten letter card"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
            <span
              style={{
                position: 'absolute',
                bottom: '14px',
                right: '14px',
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                background: 'rgba(52, 39, 49, 0.74)',
                color: '#fff',
                fontSize: '0.8rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                backdropFilter: 'blur(6px)',
              }}
            >
              <Expand size={14} />
              Tap to zoom & read clearly
            </span>
          </motion.div>

          <p
            style={{
              marginTop: '0.9rem',
              textAlign: 'center',
              fontFamily: 'var(--font-script)',
              fontSize: '1.4rem',
              color: 'var(--rose-deep)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.4rem',
            }}
          >
            <Sparkles size={15} />
            {LETTER_CONTENT.cardCaption}
          </p>
        </motion.div>

        {/* Handwritten Animated Letter */}
        <motion.div
          key={replayKey}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.8 }}
          className="letter-paper"
          style={{
            maxWidth: '760px',
            margin: '0 auto',
            borderRadius: '26px',
            padding: 'clamp(2rem, 5.5vw, 4rem) clamp(1.5rem, 5vw, 3.6rem)',
            position: 'relative',
          }}
        >
          {/* Decorative Wax Seal Badge */}
          <div
            aria-hidden="true"
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '50%',
              margin: '0 auto 1rem',
              display: 'grid',
              placeItems: 'center',
              background: 'radial-gradient(circle at 35% 30%, #e593aa, #b2526f)',
              color: '#fff',
              fontFamily: 'var(--font-serif)',
              fontSize: '1.35rem',
              fontWeight: 600,
              boxShadow: '0 10px 24px -6px rgba(178, 82, 111, 0.5)',
            }}
          >
            R
          </div>

          <p
            style={{
              textAlign: 'center',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: 'var(--rose-deep)',
              background: 'rgba(250, 220, 228, 0.45)',
              border: '1px solid rgba(201, 100, 128, 0.2)',
              borderRadius: '999px',
              padding: '0.45rem 1.1rem',
              width: 'fit-content',
              maxWidth: '100%',
              margin: '0 auto 1.8rem',
            }}
          >
            {LETTER_CONTENT.birthdayHeader}
          </p>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
            }}
          >
            {LETTER_CONTENT.paragraphs.map((line, index) => (
              <motion.p
                key={index}
                variants={lineVariants}
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize:
                    index === 0 ? 'clamp(1.75rem, 3.5vw, 2.15rem)' : 'clamp(1.38rem, 2.7vw, 1.68rem)',
                  lineHeight: 1.55,
                  color: index === 0 ? 'var(--rose-deep)' : '#3d2f39',
                  fontWeight: index === 0 ? 600 : 500,
                }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          {/* Handwritten Sign-Off */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.1 }}
            style={{
              marginTop: '2.1rem',
              paddingTop: '1.25rem',
              borderTop: '1px dashed rgba(201, 100, 128, 0.3)',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '1.55rem',
                  color: 'var(--text-secondary)',
                }}
              >
                {LETTER_CONTENT.signOffLine1}
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '1.9rem',
                  fontWeight: 700,
                  color: 'var(--rose-deep)',
                }}
              >
                {LETTER_CONTENT.signOffLine2}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="btn-soft"
              style={{ fontSize: '0.82rem', padding: '0.55rem 1.05rem' }}
            >
              <RotateCcw size={14} />
              Replay Handwriting
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox for Letter Card Image */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(34, 24, 32, 0.82)',
              backdropFilter: 'blur(8px)',
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Birthday card full view"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '920px',
                width: '100%',
                background: '#fffcf9',
                borderRadius: '22px',
                padding: '1rem',
                position: 'relative',
                boxShadow: '0 28px 70px rgba(0, 0, 0, 0.35)',
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close letter image preview"
                style={{
                  position: 'absolute',
                  top: '14px',
                  right: '14px',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.94)',
                  color: 'var(--text-primary)',
                  display: 'grid',
                  placeItems: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
                  zIndex: 2,
                }}
              >
                <X size={18} />
              </button>
              <img
                src={LETTER_CONTENT.cardImage}
                alt="Happy Birthday Ruba handwritten letter card full view"
                style={{
                  width: '100%',
                  maxHeight: '82vh',
                  objectFit: 'contain',
                  borderRadius: '14px',
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
