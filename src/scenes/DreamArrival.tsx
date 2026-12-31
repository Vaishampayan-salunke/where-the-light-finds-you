import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SCENE_COPY } from '../content/letter';
import { DreamParticles } from '../components/DreamParticles';

interface DreamArrivalProps {
  onComplete: () => void;
  reducedMotion?: boolean;
  isPageVisible?: boolean;
}

/**
 * Scene 1 — Dream arrival (0–3s)
 * Gentle fade from darkness into warm morning sunlight, mist, golden rays,
 * floating particles, and calm introductory text with discreet skip.
 */
export function DreamArrival({
  onComplete,
  reducedMotion = false,
  isPageVisible = true,
}: DreamArrivalProps) {
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    if (reducedMotion) {
      const t = window.setTimeout(onComplete, 950);
      return () => window.clearTimeout(t);
    }

    const t1 = window.setTimeout(() => setStep(2), 1450);
    const t2 = window.setTimeout(onComplete, 2950);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete, reducedMotion]);

  return (
    <section
      aria-label="Opening dream arrival"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        overflow: 'hidden',
      }}
    >
      {/* Dreamy sunrise meadow backdrop fading in from darkness */}
      <motion.div
        className="meadow-surface"
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 1.07 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.4 : 2.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Warm darkness veil dissolving gently */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0.28 }}
        transition={{ duration: reducedMotion ? 0.4 : 2.2, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(48, 34, 24, 0.16) 0%, rgba(20, 13, 8, 0.88) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Soft morning mist band */}
      <div
        aria-hidden="true"
        className={reducedMotion ? '' : 'mist-drift'}
        style={{
          position: 'fixed',
          left: '-10%',
          right: '-10%',
          bottom: '-6%',
          height: '44%',
          zIndex: 2,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(248, 221, 164, 0.36) 0%, rgba(231, 228, 216, 0.16) 45%, transparent 78%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Diagonal golden morning light rays */}
      <div className={`light-rays ${reducedMotion ? '' : 'sunlit-drift'}`} aria-hidden="true" />

      {/* Floating golden dust particles */}
      <DreamParticles
        density={42}
        paused={!isPageVisible}
        reducedMotion={reducedMotion}
        warmth="gold"
      />

      {/* Centered poetic text */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '580px',
          textAlign: 'center',
          padding: '0 0.75rem',
        }}
      >
        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: step === 1 ? 1 : 0.78, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontWeight: 400,
            fontSize: 'clamp(1.38rem, 4.4vw, 2.05rem)',
            letterSpacing: '0.03em',
            color: '#FAF1DE',
            textShadow: '0 2px 18px rgba(24, 15, 8, 0.7)',
          }}
        >
          {SCENE_COPY.arrival.line1}
        </motion.p>

        <motion.p
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: step === 2 || reducedMotion ? 1 : 0, y: step === 2 || reducedMotion ? 0 : 10 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            margin: '0.9rem 0 0',
            fontFamily: 'var(--font-hand)',
            fontSize: 'clamp(1.5rem, 4.8vw, 2.15rem)',
            fontWeight: 500,
            color: 'var(--morning-light)',
            textShadow: '0 2px 16px rgba(24, 15, 8, 0.65)',
          }}
        >
          {SCENE_COPY.arrival.line2}
        </motion.p>
      </div>

      {/* Discreet skip button */}
      <button
        type="button"
        onClick={onComplete}
        className="skip-btn"
        aria-label="Skip opening intro"
        style={{
          position: 'fixed',
          right: 'clamp(1rem, 4vw, 1.75rem)',
          bottom: 'clamp(1rem, 4vw, 1.75rem)',
          zIndex: 25,
          background: 'rgba(33, 22, 15, 0.42)',
          color: 'rgba(245, 232, 207, 0.85)',
          border: '1px solid rgba(248, 221, 164, 0.28)',
          borderRadius: '999px',
          padding: '0.45rem 1rem',
          minHeight: '38px',
          fontFamily: 'var(--font-serif)',
          fontSize: '0.92rem',
          letterSpacing: '0.08em',
          cursor: 'pointer',
          backdropFilter: 'blur(4px)',
          transition: 'opacity 0.25s ease, border-color 0.25s ease',
        }}
      >
        {SCENE_COPY.arrival.skipLabel}
      </button>
    </section>
  );
}
