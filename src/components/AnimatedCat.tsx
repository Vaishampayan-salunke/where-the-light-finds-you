import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SCENE_COPY } from '../content/letter';

interface AnimatedCatProps {
  mode?: 'sitting' | 'jumping' | 'waving';
  speechText?: string | null;
  /** Optional list of sweet messages that cycle automatically back-to-back */
  cycleMessages?: readonly string[];
  onTap?: () => void;
  reducedMotion?: boolean;
  size?: number;
  className?: string;
}

/**
 * Cute minimalist Mochi-style white cat inspired directly by the user's reference image:
 * plump smooth rounded head & dumpling body, warm dark-brown crisp outline (#5B3E31),
 * soft pink triangular inner ears, rosy blush cheeks, cheerful open mouth smile,
 * playful swinging/hopping feet, and back-to-back looping speech bubbles.
 */
export function AnimatedCat({
  mode = 'sitting',
  speechText,
  cycleMessages,
  onTap,
  reducedMotion = false,
  size = 132,
  className = '',
}: AnimatedCatProps) {
  const [tapCount, setTapCount] = useState(0);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [reactionBubble, setReactionBubble] = useState<string | null>(null);
  const [mood, setMood] = useState<'idle' | 'happy' | 'excited'>('idle');

  // Auto-cycle messages back-to-back one after another
  useEffect(() => {
    if (!cycleMessages || cycleMessages.length <= 1 || reactionBubble) return;
    const interval = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % cycleMessages.length);
    }, 3100);
    return () => window.clearInterval(interval);
  }, [cycleMessages, reactionBubble]);

  // Clear temporary tap reaction so the loop resumes smoothly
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

  const loopingText =
    cycleMessages && cycleMessages.length > 0 ? cycleMessages[cycleIndex % cycleMessages.length] : null;
  const activeBubble = reactionBubble ?? loopingText ?? speechText ?? null;
  const isCheery = mood !== 'idle' || mode === 'waving' || mode === 'jumping';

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
      {/* Back-to-back animated speech bubble (wrapper handles centering so Framer Motion never overrides translateX) */}
      <div
        style={{
          position: 'absolute',
          bottom: 'calc(100% + 6px)',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          zIndex: 32,
        }}
      >
        <AnimatePresence mode="wait">
          {activeBubble && (
            <motion.div
              key={activeBubble}
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.94 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              role="status"
              aria-live="polite"
              style={{
                position: 'relative',
                background: '#FFF8EB',
                color: '#503823',
                border: '1.2px solid rgba(91, 62, 49, 0.32)',
                borderRadius: '20px',
                padding: '0.46rem 1.05rem',
                fontFamily: 'var(--font-hand)',
                fontSize: 'clamp(1.06rem, 2.9vw, 1.24rem)',
                fontWeight: 600,
                lineHeight: 1.2,
                whiteSpace: 'nowrap',
                boxShadow: '0 8px 22px rgba(24, 14, 7, 0.3)',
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
                  background: '#FFF8EB',
                  borderRight: '1.2px solid rgba(91, 62, 49, 0.32)',
                  borderBottom: '1.2px solid rgba(91, 62, 49, 0.32)',
                  transform: 'translateX(-50%) rotate(45deg)',
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Plump white Mochi Cat button */}
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Tap the little white cat messenger"
        whileHover={reducedMotion ? undefined : { scale: 1.05 }}
        whileTap={reducedMotion ? undefined : { scale: 0.93, y: 2 }}
        animate={
          mode === 'jumping'
            ? {
                x: [0, 26, 86],
                y: [0, -34, -10],
                rotate: [0, 12, 6],
                scale: [1, 1.08, 0.96],
              }
            : mood === 'excited' && !reducedMotion
              ? { y: [0, -14, 0, -9, 0], rotate: [0, -5, 5, -2, 0] }
              : mood === 'happy' && !reducedMotion
                ? { y: [0, -8, 0], rotate: [0, 4, -4, 0] }
                : reducedMotion
                  ? { y: 0 }
                  : { y: [0, -4, 0], rotate: [0, -1.2, 1.2, 0] }
        }
        transition={
          mode === 'jumping'
            ? { duration: 0.72, ease: [0.34, 1.4, 0.64, 1] }
            : mood !== 'idle'
              ? { duration: 0.65, ease: 'easeInOut' }
              : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
        }
        style={{
          background: 'transparent',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          width: size,
          height: size * 1.02,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 10px 14px rgba(20, 12, 6, 0.34))',
        }}
      >
        <svg viewBox="0 0 140 144" width="100%" height="100%" role="img" aria-hidden="true">
          <defs>
            <radialGradient id="mochiWhite" cx="42%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="78%" stopColor="#FDF9F4" />
              <stop offset="100%" stopColor="#F3EAE0" />
            </radialGradient>
            <radialGradient id="mochiBlush" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F7BEC0" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#F7BEC0" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft contact shadow */}
          <ellipse cx="70" cy="128" rx="30" ry="6" fill="#2A190E" opacity="0.16" />

          {/* Seamless plump Mochi silhouette matching reference sticker */}
          <g stroke="#5B3E31" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
            {/* Cute short tail peeking slightly behind */}
            <g
              style={{
                transformOrigin: '94px 104px',
                animation: reducedMotion ? 'none' : 'catTailWag 2.6s ease-in-out infinite',
              }}
            >
              <path d="M90,104 C104,100 109,88 102,82" fill="none" stroke="#5B3E31" strokeWidth="8.5" />
              <path d="M90,104 C104,100 109,88 102,82" fill="none" stroke="#FFFFFF" strokeWidth="4.2" />
            </g>

            {/* Left stubby arm */}
            <g
              style={{
                transformOrigin: '45px 92px',
                animation:
                  reducedMotion
                    ? 'none'
                    : mode === 'sitting'
                      ? 'catLegSwingLeft 2.4s ease-in-out infinite'
                      : 'none',
              }}
            >
              <path
                d="M47,89 C34,94 28,104 33,108 C38,111 45,103 49,97"
                fill="url(#mochiWhite)"
              />
            </g>

            {/* Right stubby arm (waving gently) */}
            <g
              style={{
                transformOrigin: '95px 91px',
                animation:
                  reducedMotion
                    ? 'none'
                    : mode === 'waving' || mood !== 'idle'
                      ? 'catWave 0.62s ease-in-out infinite'
                      : 'catWave 3.2s ease-in-out infinite',
              }}
            >
              <path
                d="M93,89 C106,92 114,98 110,104 C106,109 98,102 92,96"
                fill="url(#mochiWhite)"
              />
            </g>

            {/* Left playful leg */}
            <g
              style={{
                transformOrigin: '56px 112px',
                animation: reducedMotion ? 'none' : 'catLegSwingLeft 2.1s ease-in-out infinite',
              }}
            >
              <path
                d="M48,109 C46,120 48,128 54,128 C60,128 63,121 63,115"
                fill="url(#mochiWhite)"
              />
            </g>

            {/* Right playful stepping leg */}
            <g
              style={{
                transformOrigin: '84px 112px',
                animation: reducedMotion ? 'none' : 'catLegSwingRight 2.1s ease-in-out infinite',
              }}
            >
              <path
                d="M77,115 C78,123 82,130 89,129 C95,128 96,118 92,108"
                fill="url(#mochiWhite)"
              />
            </g>

            {/* Rounded plump belly/torso */}
            <path
              d="M44,82 C41,97 44,116 56,117 C62,117 65,114 70,114 C75,114 78,117 84,117 C96,116 99,97 96,82 Z"
              fill="url(#mochiWhite)"
              stroke="none"
            />
            <path d="M44,84 C42,96 44,108 49,113" fill="none" />
            <path d="M96,84 C98,96 96,108 91,113" fill="none" />
            <path d="M62,115 Q70,112 78,115" fill="none" />

            {/* Signature wide squishy Mochi head with integrated ears */}
            <g
              style={{
                transformOrigin: '70px 64px',
                animation: reducedMotion ? 'none' : 'catEarTwitch 6.5s ease-in-out infinite',
              }}
            >
              <path
                d="M27,54 C24,35 28,20 35,20 C41,20 47,26 51,30 C58,28 82,28 89,30 C93,26 99,20 105,20 C112,20 116,35 113,54 C112,73 99,87 70,87 C41,87 28,73 27,54 Z"
                fill="url(#mochiWhite)"
              />

              {/* Soft pink triangular inner ears */}
              <path
                d="M32,40 C31,32 33,26 36,26 C39,26 43,31 45,35 C41,37 36,39 32,40 Z"
                fill="#F7C2C4"
                stroke="none"
              />
              <path
                d="M108,40 C109,32 107,26 104,26 C101,26 97,31 95,35 C99,37 104,39 108,40 Z"
                fill="#F7C2C4"
                stroke="none"
              />
            </g>
          </g>

          {/* Diffuse rosy oval blush cheeks */}
          <ellipse cx="42" cy="65" rx="9" ry="5.5" fill="url(#mochiBlush)" />
          <ellipse cx="98" cy="65" rx="9" ry="5.5" fill="url(#mochiBlush)" />

          {/* Tiny expressive dark dot eyes */}
          {isCheery ? (
            <>
              <path
                d="M49,57 Q54,52 59,57"
                fill="none"
                stroke="#493126"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <path
                d="M81,57 Q86,52 91,57"
                fill="none"
                stroke="#493126"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            </>
          ) : (
            <g
              style={{
                transformOrigin: '70px 56px',
                animation: reducedMotion ? 'none' : 'catBlink 4.6s ease-in-out infinite',
              }}
            >
              <circle cx="53" cy="56" r="4.2" fill="#493126" />
              <circle cx="51.8" cy="54.5" r="1.3" fill="#FFFFFF" />
              <circle cx="87" cy="56" r="4.2" fill="#493126" />
              <circle cx="85.8" cy="54.5" r="1.3" fill="#FFFFFF" />
            </g>
          )}

          {/* Joyful open happy triangle mouth like the reference sticker */}
          <path
            d="M65,61 Q70,60 75,61 C74,70 72,72 70,72 C68,72 66,70 65,61 Z"
            fill="#DC7D7D"
            stroke="#5B3E31"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="M67.2,68 Q70,66 72.8,68 C72,71 68,71 67.2,68 Z"
            fill="#F4A7A6"
          />
        </svg>
      </motion.button>
    </div>
  );
}
