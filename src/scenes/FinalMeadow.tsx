import { motion } from 'framer-motion';
import { BookOpen, Printer, RotateCcw } from 'lucide-react';
import { SCENE_COPY, SUNFLOWER_MESSAGES } from '../content/letter';
import { AnimatedCat } from '../components/AnimatedCat';
import { Butterflies } from '../components/Butterflies';
import { DreamParticles } from '../components/DreamParticles';
import { HandwrittenLetter } from '../components/HandwrittenLetter';
import { Sunflower } from '../components/Sunflower';

interface FinalMeadowProps {
  onReadAgain: () => void;
  onReplay: () => void;
  reducedMotion?: boolean;
  isPageVisible?: boolean;
}

/**
 * Scene 5 — Towards the light
 * Peaceful golden-hour sunflower meadow with two realistic moveable swaying sunflowers,
 * gently moving grass blades, butterflies, floating golden dust, the little cat returning
 * and waving, and the three subtle keepsake controls.
 */
export function FinalMeadow({
  onReadAgain,
  onReplay,
  reducedMotion = false,
  isPageVisible = true,
}: FinalMeadowProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      aria-label="Towards the light — closing scene"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 'clamp(2.5rem, 7vw, 4.5rem) clamp(1rem, 3vw, 2rem) clamp(1.5rem, 4vw, 2.5rem)',
        overflow: 'hidden',
      }}
    >
      {/* Hidden on screen, printed cleanly when "Keep this letter" is clicked */}
      <div className="print-only-letter">
        <HandwrittenLetter reducedMotion={true} />
      </div>

      {/* Screen golden-hour meadow */}
      <div className="meadow-surface no-print" aria-hidden="true" />
      <div
        className="no-print"
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background:
            'linear-gradient(180deg, rgba(48, 34, 24, 0.25) 0%, rgba(248, 221, 164, 0.14) 45%, rgba(36, 24, 14, 0.68) 100%)',
        }}
      />
      <div
        className={`light-rays no-print ${reducedMotion ? '' : 'sunlit-drift'}`}
        aria-hidden="true"
      />
      <DreamParticles
        density={42}
        paused={!isPageVisible}
        reducedMotion={reducedMotion}
        warmth="gold"
      />
      <Butterflies reducedMotion={reducedMotion} variant="meadow" />

      {/* Center poetic closing message */}
      <div
        className="no-print"
        style={{
          position: 'relative',
          zIndex: 16,
          textAlign: 'center',
          maxWidth: '640px',
          marginTop: 'clamp(1rem, 6vh, 3.5rem)',
        }}
      >
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontWeight: 500,
            fontSize: 'clamp(1.45rem, 4.5vw, 2.25rem)',
            lineHeight: 1.35,
            color: '#FFF6E3',
            textShadow: '0 3px 22px rgba(24, 14, 7, 0.72)',
          }}
        >
          “{SCENE_COPY.meadow.line1}”
        </motion.p>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            margin: '1.1rem 0 0',
            fontFamily: 'var(--font-hand)',
            fontSize: 'clamp(1.7rem, 5vw, 2.3rem)',
            fontWeight: 600,
            color: 'var(--morning-light)',
            textShadow: '0 2px 16px rgba(24, 14, 7, 0.65)',
          }}
        >
          {SCENE_COPY.meadow.line2}
        </motion.p>

        <motion.h2
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            margin: '0.45rem 0 0',
            fontFamily: 'var(--font-calligraphy)',
            fontWeight: 400,
            fontSize: 'clamp(2.5rem, 8vw, 3.6rem)',
            lineHeight: 1.15,
            color: '#FFF8EA',
            textShadow: '0 3px 18px rgba(24, 14, 7, 0.7)',
          }}
        >
          {SCENE_COPY.meadow.line3}
        </motion.h2>
      </div>

      {/* Foreground meadow tableau: Two moveable realistic sunflowers + waving cat */}
      <motion.div
        className="no-print"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          zIndex: 18,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: 'clamp(0.4rem, 3.2vw, 2.6rem)',
          width: '100%',
          maxWidth: '780px',
          marginTop: '2.5rem',
        }}
      >
        <div className="meadow-flower meadow-flower--left">
          <Sunflower
            variant="left"
            message={SUNFLOWER_MESSAGES[0]}
            size={180}
            draggable={true}
            reducedMotion={reducedMotion}
          />
        </div>

        <div style={{ paddingBottom: '0.5rem', flexShrink: 0 }}>
          <AnimatedCat
            mode="waving"
            cycleMessages={[
              SCENE_COPY.meadow.catFarewell,
              'Husharuu! ✨',
              'Stay safe always',
              'tc, okay?',
            ]}
            reducedMotion={reducedMotion}
            size={124}
          />
        </div>

        <div className="meadow-flower meadow-flower--right">
          <Sunflower
            variant="right"
            message={SUNFLOWER_MESSAGES[1]}
            size={164}
            draggable={true}
            reducedMotion={reducedMotion}
          />
        </div>
      </motion.div>

      {/* Subtle organic swaying grass blades at horizon */}
      <div
        className="no-print"
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          height: '58px',
          zIndex: 15,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <svg
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
          width="100%"
          height="100%"
          className={reducedMotion ? '' : 'grass-sway'}
        >
          <path
            d="M0,60 L0,48 L12,32 L20,49 L34,26 L44,48 L56,36 L68,50 L82,22 L92,48 L108,34 L118,49 L136,20 L146,48 L162,38 L174,50 L192,24 L204,48 L220,32 L232,50 L250,18 L262,48 L280,36 L292,50 L312,26 L326,48 L342,30 L356,49 L374,22 L386,48 L404,35 L418,50 L438,20 L452,48 L468,34 L482,50 L504,25 L516,48 L534,36 L548,50 L568,18 L580,48 L598,32 L614,50 L634,24 L648,48 L664,36 L680,50 L702,22 L716,48 L734,30 L748,50 L768,26 L782,48 L798,38 L814,50 L836,20 L850,48 L868,34 L884,50 L904,24 L918,48 L936,32 L950,50 L972,18 L986,48 L1004,36 L1020,50 L1042,26 L1056,48 L1074,30 L1090,50 L1112,22 L1128,48 L1146,36 L1164,50 L1182,28 L1200,48 L1200,60 Z"
            fill="#281C11"
            opacity="0.62"
          />
        </svg>
      </div>

      {/* Three minimal keepsake controls */}
      <motion.div
        className="scene-controls no-print"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 1.75 }}
        style={{
          position: 'relative',
          zIndex: 25,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.7rem',
          marginTop: '1.6rem',
          paddingBottom: '1.85rem',
        }}
      >
        <button type="button" onClick={onReadAgain} className="vintage-btn vintage-btn--parchment">
          <BookOpen size={15} strokeWidth={1.7} aria-hidden="true" />
          <span>{SCENE_COPY.meadow.actions.readAgain}</span>
        </button>
        <button type="button" onClick={handlePrint} className="vintage-btn vintage-btn--primary">
          <Printer size={15} strokeWidth={1.7} aria-hidden="true" />
          <span>{SCENE_COPY.meadow.actions.keepLetter}</span>
        </button>
        <button type="button" onClick={onReplay} className="vintage-btn">
          <RotateCcw size={15} strokeWidth={1.7} aria-hidden="true" />
          <span>{SCENE_COPY.meadow.actions.replay}</span>
        </button>
      </motion.div>

      <style>{`
        .meadow-flower {
          flex-shrink: 0;
        }
        @media (max-width: 560px) {
          .meadow-flower .sunflower-draggable {
            width: 112px !important;
          }
        }
      `}</style>
    </section>
  );
}
