import { useEffect, useState } from 'react';
import { AnimatePresence, motion, type MotionStyle } from 'framer-motion';

interface SunflowerProps {
  variant: 'left' | 'right';
  message: string;
  size?: number;
  draggable?: boolean;
  reducedMotion?: boolean;
  className?: string;
  style?: MotionStyle;
}

/**
 * Realistic botanical sunflower with organic wind sway animation,
 * interactive drag/move support, and tap-to-reveal quiet encouragement message.
 * Uses transparent photorealistic botanical PNG cutouts when available,
 * with a rich multi-layered SVG botanical fallback.
 */
export function Sunflower({
  variant,
  message,
  size = 190,
  draggable = true,
  reducedMotion = false,
  className = '',
  style,
}: SunflowerProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const imgSrc =
    variant === 'left'
      ? '/assets/flowers/sunflower-left.png'
      : '/assets/flowers/sunflower-right.png';

  useEffect(() => {
    if (!showMessage) return;
    const t = window.setTimeout(() => setShowMessage(false), 3600);
    return () => window.clearTimeout(t);
  }, [showMessage]);

  const swayClass = reducedMotion
    ? ''
    : variant === 'left'
      ? 'sway-left'
      : 'sway-right';

  const handleTap = () => {
    if (isDragging) return;
    setShowMessage((prev) => !prev);
  };

  return (
    <motion.div
      drag={draggable}
      dragElastic={0.22}
      dragMomentum={true}
      dragTransition={{ bounceStiffness: 180, bounceDamping: 22 }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => {
        window.setTimeout(() => setIsDragging(false), 90);
      }}
      whileDrag={{ scale: 1.05, cursor: 'grabbing', zIndex: 35 }}
      className={`sunflower-draggable ${className}`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: size,
        touchAction: draggable ? 'none' : 'auto',
        cursor: draggable ? 'grab' : 'pointer',
        userSelect: 'none',
        ...style,
      }}
    >
      {/* Floating botanical message bubble on tap */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 6px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#FAF1DE',
              color: '#503823',
              border: '1px solid rgba(130, 96, 56, 0.38)',
              borderRadius: '16px',
              padding: '0.45rem 0.9rem',
              fontFamily: 'var(--font-hand)',
              fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              boxShadow: '0 10px 24px rgba(24, 15, 8, 0.34)',
              pointerEvents: 'none',
              zIndex: 40,
            }}
          >
            {message}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '50%',
                width: '10px',
                height: '10px',
                background: '#FAF1DE',
                borderRight: '1px solid rgba(130, 96, 56, 0.38)',
                borderBottom: '1px solid rgba(130, 96, 56, 0.38)',
                transform: 'translateX(-50%) rotate(45deg)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated flower stem */}
      <button
        type="button"
        onClick={handleTap}
        aria-label={`Interactive sunflower (${variant}). Tap for a gentle reminder, or drag to move.`}
        className={swayClass}
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          width: '100%',
          cursor: draggable ? 'grab' : 'pointer',
          filter: 'var(--shadow-sunflower)',
          transformOrigin: '50% 96%',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        {!imgFailed ? (
          <img
            src={imgSrc}
            alt={
              variant === 'left'
                ? 'A realistic golden sunflower swaying softly'
                : 'A realistic golden sunflower tilted toward the light'
            }
            draggable={false}
            onError={() => setImgFailed(true)}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />
        ) : (
          <RealisticSvgSunflower variant={variant} />
        )}
      </button>
    </motion.div>
  );
}

/**
 * Rich botanical SVG fallback in case image asset fails to load.
 */
function RealisticSvgSunflower({ variant }: { variant: 'left' | 'right' }) {
  const outerPetals = Array.from({ length: 18 }, (_, i) => i * 20);
  const innerPetals = Array.from({ length: 18 }, (_, i) => i * 20 + 10);
  const seeds: Array<{ x: number; y: number; r: number }> = [];
  const goldenAngle = 137.508 * (Math.PI / 180);
  for (let i = 0; i < 85; i++) {
    const radius = Math.sqrt(i) * 3.1;
    const angle = i * goldenAngle;
    seeds.push({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius,
      r: 1.2 + (i / 85) * 0.9,
    });
  }

  return (
    <svg
      viewBox="0 0 220 380"
      width="100%"
      style={{ display: 'block', transform: variant === 'right' ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`stem-${variant}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#5C6A3B" />
          <stop offset="45%" stopColor="#7E8D54" />
          <stop offset="100%" stopColor="#4A552F" />
        </linearGradient>
        <linearGradient id={`leaf-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#89985A" />
          <stop offset="55%" stopColor="#6D7A46" />
          <stop offset="100%" stopColor="#47512C" />
        </linearGradient>
        <linearGradient id={`petal-out-${variant}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#B87616" />
          <stop offset="35%" stopColor="#DDA22F" />
          <stop offset="78%" stopColor="#F4C74F" />
          <stop offset="100%" stopColor="#FAE082" />
        </linearGradient>
        <linearGradient id={`petal-in-${variant}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#C88218" />
          <stop offset="45%" stopColor="#E9B236" />
          <stop offset="100%" stopColor="#FCE181" />
        </linearGradient>
        <radialGradient id={`center-${variant}`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#5C381C" />
          <stop offset="55%" stopColor="#3B2110" />
          <stop offset="100%" stopColor="#201107" />
        </radialGradient>
      </defs>

      {/* Curved stem */}
      <path
        d="M112,126 C108,195 102,272 110,372"
        fill="none"
        stroke={`url(#stem-${variant})`}
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      {/* Left leaf */}
      <path
        d="M107,232 C74,218 42,226 24,254 C52,262 84,258 106,242 Z"
        fill={`url(#leaf-${variant})`}
        stroke="#434C29"
        strokeWidth="1.1"
      />
      <path d="M105,237 Q70,238 30,252" fill="none" stroke="#9AA86E" strokeWidth="1.2" opacity="0.6" />
      {/* Right leaf */}
      <path
        d="M106,282 C142,264 176,274 198,304 C166,314 134,308 108,292 Z"
        fill={`url(#leaf-${variant})`}
        stroke="#434C29"
        strokeWidth="1.1"
      />
      <path d="M108,287 Q148,286 190,302" fill="none" stroke="#9AA86E" strokeWidth="1.2" opacity="0.6" />

      {/* Flower head */}
      <g transform="translate(110,112) rotate(-8)">
        {outerPetals.map((deg) => (
          <path
            key={`o-${deg}`}
            d="M0,-24 C-10,-46 -11,-78 0,-94 C11,-78 10,-46 0,-24 Z"
            fill={`url(#petal-out-${variant})`}
            stroke="#A56C16"
            strokeWidth="0.6"
            transform={`rotate(${deg})`}
          />
        ))}
        {innerPetals.map((deg) => (
          <path
            key={`i-${deg}`}
            d="M0,-22 C-8,-42 -8,-68 0,-84 C8,-68 8,-42 0,-22 Z"
            fill={`url(#petal-in-${variant})`}
            stroke="#B87A19"
            strokeWidth="0.5"
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx="0" cy="0" r="32" fill={`url(#center-${variant})`} stroke="#7D4C1A" strokeWidth="1.5" />
        {seeds.map((s, idx) => (
          <circle
            key={idx}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={idx % 4 === 0 ? '#9D6A2E' : '#533219'}
            opacity="0.72"
          />
        ))}
      </g>
    </svg>
  );
}
