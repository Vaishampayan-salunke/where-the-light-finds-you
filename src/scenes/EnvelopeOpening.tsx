import { motion } from 'framer-motion';
import { AnimatedCat } from '../components/AnimatedCat';
import { DreamParticles } from '../components/DreamParticles';
import { Sunflower } from '../components/Sunflower';
import { VintageEnvelope } from '../components/VintageEnvelope';
import { SUNFLOWER_MESSAGES } from '../content/letter';

interface EnvelopeOpeningProps {
  reducedMotion?: boolean;
  isPageVisible?: boolean;
}

/**
 * Scene 3 — Cinematic envelope opening (~2.85s)
 * Cat happily hops aside, wax seal breaks into two halves,
 * envelope flap opens in 3D perspective, folded parchment rises outward,
 * and scene gently fades toward warm morning light into the letter.
 */
export function EnvelopeOpening({
  reducedMotion = false,
  isPageVisible = true,
}: EnvelopeOpeningProps) {
  return (
    <section
      aria-label="Opening the sealed letter"
      aria-live="polite"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        overflow: 'hidden',
      }}
    >
      <div className="desk-surface" aria-hidden="true" />
      <div className="desk-vignette" aria-hidden="true" />
      <div className="light-rays" aria-hidden="true" style={{ opacity: 0.65 }} />
      <DreamParticles
        density={36}
        paused={!isPageVisible}
        reducedMotion={reducedMotion}
        warmth="gold"
      />

      {/* Camera-like gentle zoom toward rising parchment */}
      <motion.div
        initial={{ scale: 1 }}
        animate={reducedMotion ? { scale: 1 } : { scale: [1, 1.04, 1.12] }}
        transition={{ duration: reducedMotion ? 0.5 : 2.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(1rem, 3vw, 2.2rem)',
          width: '100%',
          maxWidth: '920px',
        }}
      >
        <div className="opening-flower-side">
          <Sunflower
            variant="left"
            message={SUNFLOWER_MESSAGES[0]}
            size={165}
            draggable={false}
            reducedMotion={reducedMotion}
          />
        </div>

        <div style={{ paddingTop: '3.2rem' }}>
          <VintageEnvelope phase="opening" reducedMotion={reducedMotion}>
            <AnimatedCat
              mode="jumping"
              speechText="Yay! Here it comes…"
              reducedMotion={reducedMotion}
              size={112}
            />
          </VintageEnvelope>
        </div>

        <div className="opening-flower-side">
          <Sunflower
            variant="right"
            message={SUNFLOWER_MESSAGES[1]}
            size={152}
            draggable={false}
            reducedMotion={reducedMotion}
          />
        </div>
      </motion.div>

      {/* Soft cream golden crossfade veil near end of sequence */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reducedMotion ? 0.3 : 2.2, duration: reducedMotion ? 0.35 : 0.65 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 28,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 45%, rgba(248, 229, 188, 0.68) 0%, rgba(48, 34, 24, 0.85) 100%)',
        }}
      />

      <style>{`
        .opening-flower-side { display: block; flex-shrink: 0; }
        @media (max-width: 780px) {
          .opening-flower-side { display: none; }
        }
      `}</style>
    </section>
  );
}
