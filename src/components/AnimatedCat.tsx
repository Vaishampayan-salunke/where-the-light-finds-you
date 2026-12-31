import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SCENE_COPY } from '../content/letter';

interface AnimatedCatProps {
  mode?: 'sitting' | 'jumping' | 'waving';
  speechText?: string | null;
  onTap?: () => void;
  reducedMotion?: boolean;
  size?: number;
  className?: string;
}

/**
 * Original cute white round companion cat inspired by soft Mochi-style stickers.
 * Crafted as layered inline SVG with breathing, blinking, ear twitch, swinging paws,
 * waving arm, gentle tail wag, and playful tap reactions.
 */
export function AnimatedCat({
  mode = 'sitting',
  speechText,
  onTap,
  reducedMotion = false,
  size = 128,
  className = '',
}: AnimatedCatProps) {
  const [tapCount, setTapCount] = useState(0);
  const [reactionBubble, setReactionBubble] = useState<string | null>(null);
  const [mood, setMood] = useState<'idle' | 'happy' | 'excited'>('idle');

  useEffect(() => {
    if (!reactionBubble) return;
    const t = window.setTimeout(() => {
      setReactionBubble(null);
      setMood('idle');
    }, 2800);
    return () => window.clearTimeout(t);
  }, [reactionBubble]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const next = tapCount + 1;
    setTapCount(next);

    const messages = SCENE_COPY.messenger.catTapMessages;
    if (next % 3 === 0) {
      setMood('excited');
      setReactionBubble(messages[2]);
    } else if (next % 3 === 2) {
      setMood('excited');
      setReactionBubble(messages[1]);
    } else {
      setMood('happy');
      setReactionBubble(messages[0]);
    }

    onTap?.();
  };

  const activeBubble = reactionBubble ?? speechText ?? null;
  const isHappy = mood !== 'idle' || mode === 'waving' || mode === 'jumping';

  return (
    <div
      className={`cat-wrapper ${className}`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        userSelect: 'none',
      }}
    >
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {activeBubble && (
          <motion.div
            key={activeBubble}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.94 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 4px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#FAF1DE',
              color: '#503823',
              border: '1px solid rgba(99, 68, 44, 0.32)',
              borderRadius: '18px',
              padding: '0.48rem 0.95rem',
              fontFamily: 'var(--font-hand)',
              fontSize: 'clamp(1rem, 2.8vw, 1.18rem)',
              fontWeight: 600,
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              boxShadow: '0 8px 20px rgba(24, 14, 7, 0.28)',
              pointerEvents: 'none',
              zIndex: 30,
            }}
          >
            {activeBubble}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: '50%',
                width: '10px',
                height: '10px',
                background: '#FAF1DE',
                borderRight: '1px solid rgba(99, 68, 44, 0.32)',
                borderBottom: '1px solid rgba(99, 68, 44, 0.32)',
                transform: 'translateX(-50%) rotate(45deg)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Cat Button */}
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Tap the little white cat messenger"
        whileHover={reducedMotion ? undefined : { scale: 1.05 }}
        whileTap={reducedMotion ? undefined : { scale: 0.94, y: 2 }}
        animate={
          mode === 'jumping'
            ? {
                x: [0, 26, 86],
                y: [0, -34, -10],
                rotate: [0, 12, 6],
                scale: [1, 1.08, 0.96],
              }
            : mood === 'excited' && !reducedMotion
              ? { y: [0, -14, 0, -9, 0], rotate: [0, -4, 4, -2, 0] }
              : mood === 'happy' && !reducedMotion
                ? { y: [0, -6, 0], rotate: [0, 3, -3, 0] }
                : reducedMotion
                  ? { y: 0 }
                  : { y: [0, -3.5, 0] }
        }
        transition={
          mode === 'jumping'
            ? { duration: 0.72, ease: [0.34, 1.4, 0.64, 1] }
            : mood !== 'idle'
              ? { duration: 0.65, ease: 'easeInOut' }
              : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          width: size,
          height: size * 0.98,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 10px 14px rgba(20, 12, 6, 0.34))',
        }}
      >
        <svg viewBox="0 0 140 136" width="100%" height="100%" role="img" aria-hidden="true">
          <defs>
            <radialGradient id="catFur" cx="44%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="72%" stopColor="#FAF4EC" />
              <stop offset="100%" stopColor="#EADFD1" />
            </radialGradient>
            <linearGradient id="catEarInner" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F4B7B2" />
              <stop offset="100%" stopColor="#E69A96" />
            </linearGradient>
            <radialGradient id="catBlush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F2A4A0" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F2A4A0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft contact shadow on envelope edge */}
          <ellipse cx="70" cy="112" rx="34" ry="7" fill="#2A190E" opacity="0.18" />

          {/* Wagging tail peeking from side */}
          <g
            style={{
              transformOrigin: '102px 98px',
              animation: reducedMotion ? 'none' : 'catTailWag 2.8s ease-in-out infinite',
            }}
          >
            <path
              d="M98,98 C114,92 121,76 112,68"
              fill="none"
              stroke="#6B4D38"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M98,98 C114,92 121,76 112,68"
              fill="none"
              stroke="#FAF4EC"
              strokeWidth="7.5"
              strokeLinecap="round"
            />
          </g>

          {/* Swinging legs/feet hanging over envelope */}
          {mode === 'sitting' && (
            <>
              <g
                style={{
                  transformOrigin: '54px 104px',
                  animation: reducedMotion ? 'none' : 'catLegSwingLeft 2.4s ease-in-out infinite',
                }}
              >
                <rect
                  x="46"
                  y="100"
                  width="15"
                  height="24"
                  rx="7.5"
                  fill="url(#catFur)"
                  stroke="#6B4D38"
                  strokeWidth="2.8"
                />
                <circle cx="53.5" cy="118" r="2.2" fill="#F2B8B5" opacity="0.75" />
              </g>
              <g
                style={{
                  transformOrigin: '86px 104px',
                  animation: reducedMotion ? 'none' : 'catLegSwingRight 2.4s ease-in-out infinite',
                }}
              >
                <rect
                  x="79"
                  y="100"
                  width="15"
                  height="24"
                  rx="7.5"
                  fill="url(#catFur)"
                  stroke="#6B4D38"
                  strokeWidth="2.8"
                />
                <circle cx="86.5" cy="118" r="2.2" fill="#F2B8B5" opacity="0.75" />
              </g>
            </>
          )}

          {/* Round fluffy body */}
          <path
            d="M36,78 C34,104 46,112 70,112 C94,112 106,104 104,78 C102,60 88,56 70,56 C52,56 38,60 36,78 Z"
            fill="url(#catFur)"
            stroke="#6B4D38"
            strokeWidth="2.8"
          />

          {/* Tiny waving paw on right */}
          <g
            style={{
              transformOrigin: '96px 80px',
              animation:
                reducedMotion
                  ? 'none'
                  : mode === 'waving' || mood !== 'idle'
                    ? 'catWave 0.68s ease-in-out infinite'
                    : 'catWave 3.8s ease-in-out infinite',
            }}
          >
            <ellipse
              cx="104"
              cy="76"
              rx="9"
              ry="13"
              transform="rotate(-24 104 76)"
              fill="url(#catFur)"
              stroke="#6B4D38"
              strokeWidth="2.6"
            />
            <circle cx="106" cy="70" r="2.4" fill="#F2B8B5" opacity="0.8" />
          </g>

          {/* Left resting paw */}
          <ellipse
            cx="39"
            cy="84"
            rx="8.5"
            ry="11"
            transform="rotate(20 39 84)"
            fill="url(#catFur)"
            stroke="#6B4D38"
            strokeWidth="2.6"
          />

          {/* Head + twitching ears */}
          <g
            style={{
              transformOrigin: '70px 58px',
              transform: mood === 'happy' ? 'rotate(-3deg)' : 'rotate(0deg)',
              transition: 'transform 0.3s ease',
            }}
          >
            {/* Left ear */}
            <g
              style={{
                transformOrigin: '44px 36px',
                animation: reducedMotion ? 'none' : 'catEarTwitch 6.5s ease-in-out infinite',
              }}
            >
              <path
                d="M35,44 C31,26 36,15 44,18 C50,20 55,28 57,34"
                fill="url(#catFur)"
                stroke="#6B4D38"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              <path d="M39,37 C37,27 40,22 44,23 C48,25 50,30 51,33 Z" fill="url(#catEarInner)" />
            </g>

            {/* Right ear */}
            <path
              d="M105,44 C109,26 104,15 96,18 C90,20 85,28 83,34"
              fill="url(#catFur)"
              stroke="#6B4D38"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path d="M101,37 C103,27 100,22 96,23 C92,25 90,30 89,33 Z" fill="url(#catEarInner)" />

            {/* Soft round face */}
            <ellipse
              cx="70"
              cy="52"
              rx="39"
              ry="31"
              fill="url(#catFur)"
              stroke="#6B4D38"
              strokeWidth="2.8"
            />

            {/* Rosy cheeks */}
            <ellipse cx="46" cy="59" rx="9" ry="5.5" fill="url(#catBlush)" />
            <ellipse cx="94" cy="59" rx="9" ry="5.5" fill="url(#catBlush)" />

            {/* Eyes */}
            {isHappy ? (
              <>
                <path
                  d="M49,50 Q55,44 61,50"
                  fill="none"
                  stroke="#4C3222"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M79,50 Q85,44 91,50"
                  fill="none"
                  stroke="#4C3222"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <g
                style={{
                  transformOrigin: '70px 49px',
                  animation: reducedMotion ? 'none' : 'catBlink 4.8s ease-in-out infinite',
                }}
              >
                <circle cx="55" cy="49" r="4.6" fill="#4C3222" />
                <circle cx="53.6" cy="47.4" r="1.6" fill="#FFFFFF" />
                <circle cx="85" cy="49" r="4.6" fill="#4C3222" />
                <circle cx="83.6" cy="47.4" r="1.6" fill="#FFFFFF" />
              </g>
            )}

            {/* Tiny nose & cheerful mouth */}
            <ellipse cx="70" cy="55" rx="2.4" ry="1.8" fill="#D78E8A" />
            {isHappy ? (
              <path
                d="M62,59 Q66,66 70,60 Q74,66 78,59"
                fill="#E88F8B"
                fillOpacity="0.45"
                stroke="#5A3C2A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M63,59 Q66.5,64 70,59 Q73.5,64 77,59"
                fill="none"
                stroke="#5A3C2A"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            )}

            {/* Delicate whiskers */}
            <g stroke="#7A5B44" strokeWidth="1.5" strokeLinecap="round" opacity="0.65">
              <line x1="36" y1="53" x2="26" y2="51" />
              <line x1="36" y1="58" x2="25" y2="60" />
              <line x1="104" y1="53" x2="114" y2="51" />
              <line x1="104" y1="58" x2="115" y2="60" />
            </g>

            {/* Tiny golden sunflower headband bud on ear */}
            <g transform="translate(92,26) scale(0.46)">
              <circle cx="0" cy="-10" r="5" fill="#E8B94B" />
              <circle cx="9" cy="-4" r="5" fill="#D9A441" />
              <circle cx="6" cy="7" r="5" fill="#E8B94B" />
              <circle cx="-6" cy="7" r="5" fill="#D9A441" />
              <circle cx="-9" cy="-4" r="5" fill="#E8B94B" />
              <circle cx="0" cy="0" r="6" fill="#5A361E" />
            </g>
          </g>
        </svg>
      </motion.button>
    </div>
  );
}
