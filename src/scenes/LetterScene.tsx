import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SCENE_COPY, SUNFLOWER_MESSAGES } from '../content/letter';
import { Butterflies } from '../components/Butterflies';
import { DreamParticles } from '../components/DreamParticles';
import { HandwrittenLetter } from '../components/HandwrittenLetter';
import { Sunflower } from '../components/Sunflower';

interface LetterSceneProps {
  onContinueToMeadow: () => void;
  reducedMotion?: boolean;
  isPageVisible?: boolean;
}

/**
 * Scene 4 — Handwritten letter reading experience
 * Aged parchment letter in center with comfortable vertical scrolling on mobile.
 * Exactly TWO realistic, animated, moveable (draggable) sunflowers placed
 * cleanly OUTSIDE the letter paper so no words are ever obstructed.
 */
export function LetterScene({
  onContinueToMeadow,
  reducedMotion = false,
  isPageVisible = true,
}: LetterSceneProps) {
  return (
    <section
      className="letter-scene-container"
      aria-label="Reading the handwritten letter"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        padding: 'clamp(1.6rem, 4.5vw, 3.6rem) clamp(0.85rem, 3vw, 2rem) clamp(3.5rem, 8vw, 5.5rem)',
        overflowX: 'hidden',
      }}
    >
      {/* Antique desk atmosphere with slowly shifting sunlight */}
      <div className="desk-surface" aria-hidden="true" />
      <div className="desk-vignette" aria-hidden="true" />
      <div
        className={`light-rays ${reducedMotion ? '' : 'sunlit-drift'}`}
        aria-hidden="true"
        style={{ opacity: 0.42 }}
      />
      <DreamParticles
        density={24}
        paused={!isPageVisible}
        reducedMotion={reducedMotion}
        warmth="soft"
      />
      <Butterflies reducedMotion={reducedMotion} variant="letter" />

      {/* Mobile / narrow viewport: realistic moveable sunflower pair ABOVE & OUTSIDE the letter */}
      <div className="letter-flowers-mobile no-print">
        <Sunflower
          variant="left"
          message={SUNFLOWER_MESSAGES[0]}
          size={112}
          draggable={true}
          reducedMotion={reducedMotion}
        />
        <Sunflower
          variant="right"
          message={SUNFLOWER_MESSAGES[1]}
          size={104}
          draggable={true}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Subtle interaction hint outside the letter */}
      <p
        className="sunflower-tip-note no-print"
        style={{
          position: 'relative',
          zIndex: 12,
          textAlign: 'center',
          margin: '0 auto clamp(0.9rem, 2.2vw, 1.4rem)',
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic',
          fontSize: '0.9rem',
          color: 'rgba(248, 221, 164, 0.72)',
          letterSpacing: '0.02em',
        }}
      >
        {SCENE_COPY.letter.sunflowerHint}
      </p>

      {/* Main desktop 3-column botanical desk composition: [Sunflower Left] [Letter] [Sunflower Right] */}
      <div className="letter-layout">
        {/* Left sunflower OUTSIDE the letter */}
        <div className="letter-flower-desktop letter-flower-desktop--left sunflower-layer no-print">
          <div className="flower-sticky">
            <Sunflower
              variant="left"
              message={SUNFLOWER_MESSAGES[0]}
              size={195}
              draggable={true}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Center genuine handwritten parchment letter */}
        <div style={{ position: 'relative', zIndex: 10, width: '100%', minWidth: 0 }}>
          <HandwrittenLetter reducedMotion={reducedMotion} />

          {/* Invitation to Scene 5 — Towards the light */}
          <motion.div
            className="letter-footer-actions no-print"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
            style={{
              marginTop: 'clamp(2.2rem, 5vw, 3.2rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.9rem',
              textAlign: 'center',
            }}
          >
            <button
              type="button"
              onClick={onContinueToMeadow}
              className="vintage-btn vintage-btn--primary"
              style={{
                padding: '0.82rem 1.85rem',
                fontSize: '1.08rem',
              }}
            >
              <Sparkles size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{SCENE_COPY.letter.continueInvite}</span>
            </button>
          </motion.div>
        </div>

        {/* Right sunflower OUTSIDE the letter */}
        <div className="letter-flower-desktop letter-flower-desktop--right sunflower-layer no-print">
          <div className="flower-sticky">
            <Sunflower
              variant="right"
              message={SUNFLOWER_MESSAGES[1]}
              size={182}
              draggable={true}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>

      <style>{`
        .letter-layout {
          position: relative;
          z-index: 10;
          max-width: 1180px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(170px, 1fr) minmax(0, 660px) minmax(170px, 1fr);
          gap: clamp(1.2rem, 3vw, 2.75rem);
          align-items: start;
        }
        .letter-flower-desktop {
          display: flex;
          justify-content: center;
          position: relative;
          z-index: 18;
        }
        .letter-flower-desktop--left {
          padding-top: 2.5rem;
        }
        .letter-flower-desktop--right {
          padding-top: 9rem;
        }
        .flower-sticky {
          position: sticky;
          top: 22vh;
        }
        .letter-flowers-mobile {
          display: none;
          position: relative;
          z-index: 18;
          align-items: flex-end;
          justify-content: center;
          gap: 1.8rem;
          margin-bottom: 0.75rem;
        }
        @media (max-width: 1040px) {
          .letter-layout {
            grid-template-columns: minmax(0, 1fr);
            max-width: 660px;
          }
          .letter-flower-desktop {
            display: none;
          }
          .letter-flowers-mobile {
            display: flex;
          }
        }
      `}</style>
    </section>
  );
}
