import { motion } from 'framer-motion';
import { LETTER_CONTENT } from '../content/letter';

interface HandwrittenLetterProps {
  reducedMotion?: boolean;
}

/**
 * Genuine selectable HTML handwritten letter rendered on aged parchment.
 * Uses readable handwritten typography (Caveat), elegant calligraphy for
 * salutation & signature (Alex Brush), comfortable generous margins,
 * gentle scroll-in reveals, and SVG stroke-inspired signature reveal.
 */
export function HandwrittenLetter({ reducedMotion = false }: HandwrittenLetterProps) {
  return (
    <div className="parchment-stack">
      <div className="parchment-lace-peek no-print" aria-hidden="true" />
      <article
        className="parchment-sheet"
        aria-label="A New Year letter for Bhumii"
        style={{
          width: '100%',
          maxWidth: '676px',
          margin: '0 auto',
        }}
      >
        {/* Delicate dried lavender & wild chamomile corner sprig inspired by 3rd reference photo */}
        <svg
          className="no-print"
          aria-hidden="true"
          viewBox="0 0 180 150"
          style={{
            position: 'absolute',
            top: '-4px',
            right: '-6px',
            width: 'clamp(112px, 24vw, 158px)',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 4,
            opacity: 0.9,
            filter: 'drop-shadow(2px 6px 8px rgba(48, 30, 14, 0.26))',
          }}
        >
          {/* Dried lavender stems */}
          <path d="M174,8 C134,26 98,54 58,92" fill="none" stroke="#6E6342" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M170,28 C138,44 108,68 78,104" fill="none" stroke="#7A6D48" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M176,50 C150,58 128,74 108,98" fill="none" stroke="#665C3C" strokeWidth="1.4" strokeLinecap="round" />
          {/* Lavender buds */}
          {[
            [118, 38], [108, 46], [98, 55], [88, 64], [78, 74], [69, 83],
            [128, 51], [118, 60], [108, 70], [98, 80], [88, 91],
            [144, 62], [134, 70], [124, 79], [116, 88],
          ].map(([cx, cy], idx) => (
            <ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="4.2"
              ry="2.6"
              transform={`rotate(-38 ${cx} ${cy})`}
              fill={idx % 2 === 0 ? '#79608A' : '#967CA8'}
              opacity="0.92"
            />
          ))}
          {/* Tiny dried chamomile blossom */}
          <g transform="translate(142,34)">
            {Array.from({ length: 10 }, (_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-9"
                rx="2.3"
                ry="5.5"
                fill="#F7EFE0"
                stroke="#C9B799"
                strokeWidth="0.4"
                transform={`rotate(${i * 36})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#C98E2E" />
          </g>
          {/* Second smaller chamomile blossom */}
          <g transform="translate(124,20) scale(0.76)">
            {Array.from({ length: 10 }, (_, i) => (
              <ellipse
                key={i}
                cx="0"
                cy="-9"
                rx="2.3"
                ry="5.5"
                fill="#F5EBDA"
                stroke="#C9B799"
                strokeWidth="0.4"
                transform={`rotate(${i * 36})`}
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill="#BE8225" />
          </g>
        </svg>

        {/* Vintage brass-nib fountain pen resting gently in lower-left empty margin */}
        <svg
          className="no-print"
          aria-hidden="true"
          viewBox="0 0 210 44"
          style={{
            position: 'absolute',
            bottom: '18px',
            left: '16px',
            width: 'clamp(124px, 28vw, 178px)',
            height: 'auto',
            pointerEvents: 'none',
            zIndex: 4,
            opacity: 0.88,
            transform: 'rotate(-8deg)',
            filter: 'drop-shadow(2px 7px 9px rgba(32, 18, 8, 0.34))',
          }}
        >
          <defs>
            <linearGradient id="penBarrel" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#463022" />
              <stop offset="35%" stopColor="#261810" />
              <stop offset="100%" stopColor="#140C07" />
            </linearGradient>
            <linearGradient id="goldNib" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5D782" />
              <stop offset="55%" stopColor="#C99736" />
              <stop offset="100%" stopColor="#855C18" />
            </linearGradient>
          </defs>
          {/* Dark walnut barrel */}
          <path d="M10,14 L132,12 C138,12 142,15 142,22 C142,29 138,32 132,32 L10,29 C6,29 4,26 4,22 C4,17 6,14 10,14 Z" fill="url(#penBarrel)" />
          {/* Brass trim rings */}
          <rect x="122" y="12" width="6" height="20" rx="1" fill="url(#goldNib)" />
          <rect x="135" y="14" width="12" height="16" rx="1.5" fill="url(#goldNib)" />
          {/* Fountain pen gold nib */}
          <path d="M147,15 C166,15 184,18 202,22 C184,26 166,29 147,29 Z" fill="url(#goldNib)" stroke="#6B4710" strokeWidth="0.6" />
          <line x1="168" y1="22" x2="201" y2="22" stroke="#3E260A" strokeWidth="0.9" />
          <circle cx="166" cy="22" r="2" fill="#3E260A" />
        </svg>

        <div className="parchment-deckle">
        {/* Date stamp */}
        <motion.p
          className="letter-date"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            margin: '0 0 1.4rem',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(0.95rem, 2.4vw, 1.08rem)',
            letterSpacing: '0.06em',
            color: 'var(--sepia-soft)',
          }}
        >
          {LETTER_CONTENT.date}
        </motion.p>

        {/* Calligraphic salutation */}
        <motion.h1
          className="letter-salutation"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          style={{
            margin: '0 0 1.55rem',
            fontFamily: 'var(--font-calligraphy)',
            fontWeight: 400,
            fontSize: 'clamp(2.4rem, 7vw, 3.25rem)',
            lineHeight: 1.15,
            color: 'var(--sepia-ink)',
            letterSpacing: '0.01em',
          }}
        >
          {LETTER_CONTENT.salutation}
        </motion.h1>

        {/* Exact letter paragraphs — selectable HTML, gentle scroll reveal */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(1.05rem, 2.6vw, 1.35rem)',
          }}
        >
          {LETTER_CONTENT.paragraphs.map((text, index) => {
            const isCelebration = text.startsWith('Happy New Year');
            return (
              <motion.p
                key={index}
                className="letter-paragraph"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index < 2 ? 0.28 + index * 0.14 : 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-hand)',
                  fontSize: isCelebration
                    ? 'clamp(1.6rem, 4.6vw, 1.98rem)'
                    : 'clamp(1.28rem, 3.5vw, 1.52rem)',
                  fontWeight: isCelebration ? 600 : 500,
                  lineHeight: 1.56,
                  color: isCelebration ? '#432B18' : 'var(--sepia-ink)',
                  letterSpacing: '0.006em',
                }}
              >
                {text}
              </motion.p>
            );
          })}
        </div>

        {/* Subtle ink rule */}
        <div
          aria-hidden="true"
          style={{
            height: '1px',
            width: '100%',
            margin: '2rem 0 1.4rem',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(99, 68, 44, 0.32) 18%, rgba(99, 68, 44, 0.32) 82%, transparent 100%)',
          }}
        />

        {/* Closing & animated signature ("Vaish") */}
        <motion.div
          className="letter-closing-block"
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            textAlign: 'right',
            gap: '0.2rem',
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-hand)',
              fontSize: 'clamp(1.3rem, 3.4vw, 1.5rem)',
              fontWeight: 500,
              color: 'var(--sepia-soft)',
            }}
          >
            {LETTER_CONTENT.closing}
          </p>

          {/* Animated handwritten flourish signature */}
          <div style={{ position: 'relative', display: 'inline-block', paddingRight: '0.2rem' }}>
            <motion.span
              className="letter-signature-text"
              initial={reducedMotion ? false : { opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-calligraphy)',
                fontSize: 'clamp(2.85rem, 8vw, 3.6rem)',
                lineHeight: 1.05,
                color: '#432B18',
              }}
            >
              {LETTER_CONTENT.signature}
            </motion.span>

            {/* Handwritten SVG ink underline flourish */}
            <svg
              viewBox="0 0 130 16"
              aria-hidden="true"
              style={{
                display: 'block',
                width: '100%',
                height: '14px',
                marginTop: '-6px',
                overflow: 'visible',
              }}
            >
              <motion.path
                d="M4,10 C32,4 78,2 126,9"
                fill="none"
                stroke="#6E4E33"
                strokeWidth="1.7"
                strokeLinecap="round"
                initial={reducedMotion ? { opacity: 1 } : { clipPath: 'inset(0 100% 0 0)', opacity: 0.7 }}
                whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.05, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>
        </motion.div>

        {/* Handwritten Postscript */}
        <motion.p
          className="letter-postscript"
          initial={reducedMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          style={{
            margin: '2rem 0 3.3rem',
            paddingTop: '1.15rem',
            borderTop: '1px dashed rgba(99, 68, 44, 0.24)',
            fontFamily: 'var(--font-hand)',
            fontSize: 'clamp(1.1rem, 3vw, 1.28rem)',
            fontWeight: 500,
            lineHeight: 1.5,
            color: '#63442C',
          }}
        >
          {LETTER_CONTENT.postscript}
        </motion.p>
      </div>
    </article>
  </div>
  );
}
