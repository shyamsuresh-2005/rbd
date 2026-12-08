import { motion, useScroll, useSpring } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'letter', label: 'Letter' },
  { id: 'surprise', label: 'Surprise' },
];

export default function ScrollNavigation() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top gradient scroll progress hairline */}
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0%',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #e58ca5, #b494dc, #e2b878)',
          zIndex: 60,
        }}
      />

      {/* Floating glass navigation bar */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        aria-label="Section navigation"
        style={{
          position: 'fixed',
          top: '14px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          paddingInline: '0.75rem',
          pointerEvents: 'none',
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            padding: '0.38rem 0.55rem',
            borderRadius: '999px',
            background: 'rgba(255, 252, 249, 0.85)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(226, 178, 196, 0.42)',
            boxShadow: '0 10px 28px -10px rgba(158, 67, 95, 0.18)',
            overflowX: 'auto',
            maxWidth: '100%',
            pointerEvents: 'auto',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.32rem 0.7rem',
              fontFamily: 'var(--font-serif)',
              fontWeight: 600,
              fontSize: '0.98rem',
              color: 'var(--rose-deep)',
              whiteSpace: 'nowrap',
            }}
          >
            <Sparkles size={14} />
            Ruba
          </span>
          <span
            aria-hidden="true"
            style={{
              width: '1px',
              height: '16px',
              background: 'rgba(201, 100, 128, 0.25)',
              marginRight: '0.2rem',
            }}
          />
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              style={{
                padding: '0.35rem 0.72rem',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 500,
                color: 'var(--text-secondary)',
                whiteSpace: 'nowrap',
                transition: 'background 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(250, 220, 228, 0.55)';
                e.currentTarget.style.color = 'var(--rose-deep)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = 'var(--text-secondary)';
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </motion.nav>
    </>
  );
}
