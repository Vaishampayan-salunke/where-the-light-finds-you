import { motion } from 'framer-motion';

interface VintageEnvelopeProps {
  phase: 'closed' | 'opening';
  onOpen?: () => void;
  reducedMotion?: boolean;
  children?: React.ReactNode; // Cat sits above the envelope edge
}

/**
 * Vintage antique cream cotton envelope with realistic layered folds,
 * paper texture, engraved burgundy wax seal ("B"), and 3D perspective opening.
 */
export function VintageEnvelope({
  phase,
  onOpen,
  reducedMotion = false,
  children,
}: VintageEnvelopeProps) {
  const isOpening = phase === 'opening';

  return (
    <div
      className={isOpening || reducedMotion ? '' : 'envelope-float'}
      style={{
        position: 'relative',
        width: 'min(88vw, 430px)',
        margin: '0 auto',
        perspective: '1300px',
      }}
    >
      {/* Cat sits naturally above the top edge */}
      {children && (
        <div
          style={{
            position: 'relative',
            zIndex: 25,
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '-30px',
            pointerEvents: 'auto',
          }}
        >
          {children}
        </div>
      )}

      {/* Interactive envelope body */}
      <motion.div
        role={isOpening ? undefined : 'button'}
        tabIndex={isOpening ? -1 : 0}
        aria-label="Vintage envelope for Bhumii with burgundy wax seal B. Tap to open."
        onClick={isOpening ? undefined : onOpen}
        onKeyDown={(e) => {
          if (isOpening) return;
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen?.();
          }
        }}
        whileHover={isOpening || reducedMotion ? undefined : { scale: 1.018, y: -3 }}
        whileTap={isOpening || reducedMotion ? undefined : { scale: 0.99 }}
        animate={
          isOpening
            ? { scale: reducedMotion ? 1.04 : 1.07, y: reducedMotion ? 0 : 18 }
            : { scale: 1, y: 0 }
        }
        transition={{ duration: isOpening ? 0.9 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1.52 / 1',
          borderRadius: '4px 6px 5px 4px',
          background: 'linear-gradient(160deg, #F5EAD2 0%, #E7D4B1 60%, #DAC198 100%)',
          boxShadow: 'var(--shadow-envelope)',
          cursor: isOpening ? 'default' : 'pointer',
          transformStyle: 'preserve-3d',
          overflow: 'visible',
          border: '1px solid rgba(130, 96, 56, 0.35)',
        }}
      >
        {/* Inner paper grain overlay */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            opacity: 0.25,
            mixBlendMode: 'multiply',
            pointerEvents: 'none',
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 220 220' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='e'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23e)' opacity='0.5'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Inside dark warm envelope cavity */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: '2px',
            background: 'linear-gradient(180deg, #A98658 0%, #C7A678 48%, #DCC39A 100%)',
            borderRadius: '3px',
            zIndex: 1,
          }}
        />

        {/* Rising folded parchment letter inside */}
        <motion.div
          aria-hidden="true"
          initial={{ y: 0, scaleY: 0.96, opacity: 0.96 }}
          animate={
            isOpening
              ? {
                  y: reducedMotion ? -18 : -118,
                  scaleY: reducedMotion ? 1 : 1.12,
                  scaleX: reducedMotion ? 1 : 1.03,
                  opacity: 1,
                }
              : { y: 0, scaleY: 0.96, opacity: 0.95 }
          }
          transition={{
            delay: isOpening ? (reducedMotion ? 0.1 : 0.95) : 0,
            duration: reducedMotion ? 0.45 : 1.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: 'absolute',
            left: '6%',
            right: '6%',
            top: '8%',
            bottom: '10%',
            zIndex: 3,
            background: 'linear-gradient(180deg, #FAF0DA 0%, #EFE0C1 65%, #E4CEAA 100%)',
            border: '1px solid rgba(130, 96, 56, 0.3)',
            borderRadius: '3px',
            boxShadow: '0 8px 26px rgba(34, 21, 10, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            padding: '1.1rem 1.4rem',
            overflow: 'hidden',
          }}
        >
          {/* Hint of handwriting lines without revealing full letter */}
          <span
            style={{
              fontFamily: 'var(--font-calligraphy)',
              fontSize: 'clamp(1.25rem, 4vw, 1.7rem)',
              color: 'rgba(80, 56, 35, 0.65)',
              marginBottom: '0.35rem',
            }}
          >
            Dear Bhumii,
          </span>
          <div style={{ width: '82%', display: 'flex', flexDirection: 'column', gap: '7px', opacity: 0.22 }}>
            <div style={{ height: '2px', background: '#63442C', borderRadius: '2px', width: '94%' }} />
            <div style={{ height: '2px', background: '#63442C', borderRadius: '2px', width: '88%' }} />
            <div style={{ height: '2px', background: '#63442C', borderRadius: '2px', width: '92%' }} />
            <div style={{ height: '2px', background: '#63442C', borderRadius: '2px', width: '74%' }} />
          </div>
        </motion.div>

        {/* Left triangular side flap */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
            background: 'linear-gradient(125deg, #EAD8B5 0%, #DBC39A 100%)',
            borderLeft: '1px solid rgba(110, 78, 44, 0.16)',
            pointerEvents: 'none',
          }}
        />

        {/* Right triangular side flap */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
            background: 'linear-gradient(235deg, #E8D5B1 0%, #D5BC91 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Bottom triangular pocket flap */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 6,
            clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
            background: 'linear-gradient(0deg, #DFC8A0 0%, #EEDFBF 90%)',
            filter: 'drop-shadow(0 -2px 5px rgba(58, 38, 18, 0.14))',
            pointerEvents: 'none',
          }}
        />

        {/* Fold crease subtle lines */}
        <svg
          viewBox="0 0 400 264"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 7,
            pointerEvents: 'none',
            opacity: 0.28,
          }}
        >
          <line x1="0" y1="264" x2="200" y2="127" stroke="#7A5630" strokeWidth="1.2" />
          <line x1="400" y1="264" x2="200" y2="127" stroke="#7A5630" strokeWidth="1.2" />
        </svg>

        {/* Top opening flap (3D perspective) */}
        <motion.div
          aria-hidden="true"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: isOpening ? -172 : 0 }}
          transition={{
            delay: isOpening ? (reducedMotion ? 0 : 0.42) : 0,
            duration: reducedMotion ? 0.35 : 0.85,
            ease: [0.42, 0, 0.22, 1],
          }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: isOpening ? 2 : 8,
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'polygon(0 0, 100% 0, 50% 57%)',
              background: 'linear-gradient(180deg, #F6ECD6 0%, #E8D5B0 78%, #DBC195 100%)',
              filter: 'drop-shadow(0 5px 10px rgba(42, 26, 12, 0.22))',
              borderTop: '1px solid rgba(255, 250, 238, 0.6)',
            }}
          />
        </motion.div>

        {/* Burgundy Wax Seal ("B") that breaks apart on open */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '55%',
            width: '74px',
            height: '74px',
            transform: 'translate(-50%, -50%)',
            zIndex: 12,
            pointerEvents: 'none',
          }}
        >
          {/* Left broken half */}
          <motion.div
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={
              isOpening
                ? {
                    x: reducedMotion ? -10 : -34,
                    y: reducedMotion ? 6 : 22,
                    rotate: -26,
                    opacity: 0,
                    scale: 0.86,
                  }
                : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: reducedMotion ? 0.35 : 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'polygon(0 0, 53% 0, 47% 32%, 55% 63%, 48% 100%, 0 100%)',
              filter: 'drop-shadow(0 5px 10px rgba(32, 14, 10, 0.5))',
            }}
          >
            <WaxSealSvg />
          </motion.div>

          {/* Right broken half */}
          <motion.div
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={
              isOpening
                ? {
                    x: reducedMotion ? 10 : 34,
                    y: reducedMotion ? 6 : 28,
                    rotate: 28,
                    opacity: 0,
                    scale: 0.86,
                  }
                : { x: 0, y: 0, rotate: 0, opacity: 1 }
            }
            transition={{ duration: reducedMotion ? 0.35 : 0.72, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              inset: 0,
              clipPath: 'polygon(53% 0, 100% 0, 100% 100%, 48% 100%, 55% 63%, 47% 32%)',
              filter: 'drop-shadow(0 5px 10px rgba(32, 14, 10, 0.5))',
            }}
          >
            <WaxSealSvg />
          </motion.div>
        </div>

        {/* Subtle stamped postal flourish in lower-left corner */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '16px',
            zIndex: 9,
            fontFamily: 'var(--font-serif)',
            fontSize: '0.72rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(80, 56, 35, 0.42)',
            pointerEvents: 'none',
          }}
        >
          01 · 01 · 2027
        </div>
      </motion.div>
    </div>
  );
}

function WaxSealSvg() {
  return (
    <svg viewBox="0 0 88 88" width="100%" height="100%" aria-hidden="true">
      <defs>
        <radialGradient id="waxBody" cx="34%" cy="30%" r="68%">
          <stop offset="0%" stopColor="#A65442" />
          <stop offset="48%" stopColor="#79392C" />
          <stop offset="85%" stopColor="#58251B" />
          <stop offset="100%" stopColor="#3E1811" />
        </radialGradient>
        <radialGradient id="waxRim" cx="50%" cy="50%" r="50%">
          <stop offset="72%" stopColor="#5C271D" stopOpacity="0" />
          <stop offset="92%" stopColor="#9C4D3B" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#411911" stopOpacity="0.9" />
        </radialGradient>
      </defs>
      {/* Organic uneven melted wax perimeter */}
      <path
        d="M44,4 C53,3 63,8 70,13 C78,19 83,28 84,38 C86,49 82,60 75,68 C67,77 56,83 45,84 C34,85 23,80 15,72 C7,64 4,53 5,42 C6,31 11,20 19,13 C26,7 35,5 44,4 Z"
        fill="url(#waxBody)"
      />
      <circle cx="44" cy="44" r="32" fill="url(#waxRim)" />
      {/* Inner recessed stamp ring */}
      <circle
        cx="44"
        cy="44"
        r="27"
        fill="none"
        stroke="#461B13"
        strokeWidth="2.2"
        opacity="0.72"
      />
      <circle
        cx="44"
        cy="44"
        r="25"
        fill="none"
        stroke="#C57B66"
        strokeWidth="0.9"
        opacity="0.45"
      />
      {/* Engraved monogram "B" */}
      <text
        x="44"
        y="55"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="36"
        fontWeight="600"
        fill="#E5C0A8"
        opacity="0.88"
        style={{ textShadow: '0 1px 1px rgba(40,12,8,0.8)' }}
      >
        B
      </text>
    </svg>
  );
}
