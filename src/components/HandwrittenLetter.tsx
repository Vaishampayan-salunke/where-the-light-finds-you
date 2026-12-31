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
    <article
      className="parchment-sheet"
      aria-label="A New Year letter for Bhumii"
      style={{
        width: '100%',
        maxWidth: '660px',
        margin: '0 auto',
      }}
    >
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
            margin: '2rem 0 0',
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
  );
}
