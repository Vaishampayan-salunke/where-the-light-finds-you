import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, X } from 'lucide-react';
import { LETTER_PASSWORD, SCENE_COPY, SUNFLOWER_MESSAGES } from '../content/letter';
import { AnimatedCat } from '../components/AnimatedCat';
import { DreamParticles } from '../components/DreamParticles';
import { Sunflower } from '../components/Sunflower';
import { VintageEnvelope } from '../components/VintageEnvelope';

interface LittleMessengerProps {
  onUnlockSuccess: () => void;
  hasOpenedBefore?: boolean;
  reducedMotion?: boolean;
  isPageVisible?: boolean;
}

/**
 * Scene 2 — The little messenger
 * Vintage desk atmosphere, sealed cream envelope with wax seal "B",
 * cute animated cat sitting on top edge, two realistic moveable sunflowers
 * placed OUTSIDE the envelope, and a delicate password modal ("Bhumi")
 * revealed when the recipient taps to open the letter.
 */
export function LittleMessenger({
  onUnlockSuccess,
  hasOpenedBefore = false,
  reducedMotion = false,
  isPageVisible = true,
}: LittleMessengerProps) {
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!showPasswordModal) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 140);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPasswordModal(false);
        setError(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showPasswordModal]);

  const openPasswordPrompt = () => {
    setError(null);
    setPassword('');
    setShowPasswordModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();
    if (cleaned === LETTER_PASSWORD.toLowerCase()) {
      setError(null);
      setShowPasswordModal(false);
      onUnlockSuccess();
    } else {
      setError(SCENE_COPY.messenger.passwordError);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
    }
  };

  return (
    <section
      aria-label="Your waiting letter from Vaish"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(1.25rem, 4vw, 2.5rem) clamp(0.85rem, 3vw, 2rem)',
        overflow: 'hidden',
      }}
    >
      {/* Antique walnut desk backdrop */}
      <div className="desk-surface" aria-hidden="true" />
      <div className="desk-vignette" aria-hidden="true" />
      <div
        className={`light-rays ${reducedMotion ? '' : 'sunlit-drift'}`}
        aria-hidden="true"
        style={{ opacity: 0.45 }}
      />
      <DreamParticles
        density={28}
        paused={!isPageVisible}
        reducedMotion={reducedMotion}
        warmth="amber"
      />

      {/* Quiet top date */}
      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75 }}
        style={{
          position: 'relative',
          zIndex: 10,
          margin: '0 0 0.9rem',
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(0.82rem, 2.2vw, 0.95rem)',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: 'rgba(248, 221, 164, 0.85)',
          textAlign: 'center',
        }}
      >
        {SCENE_COPY.messenger.dateLine}
      </motion.p>

      {/* Main composition: Two realistic moveable sunflowers OUTSIDE the envelope */}
      <div
        style={{
          position: 'relative',
          zIndex: 12,
          width: '100%',
          maxWidth: '940px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(0.75rem, 3vw, 2.25rem)',
          flexWrap: 'nowrap',
        }}
      >
        {/* Left realistic sunflower — desktop/tablet side */}
        <div
          className="messenger-flower-side"
          style={{
            flexShrink: 0,
            zIndex: 16,
          }}
        >
          <Sunflower
            variant="left"
            message={SUNFLOWER_MESSAGES[0]}
            size={170}
            draggable={true}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Center envelope + cute sitting cat */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            zIndex: 15,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: '3.2rem',
          }}
        >
          <VintageEnvelope
            phase="closed"
            onOpen={openPasswordPrompt}
            reducedMotion={reducedMotion}
          >
            <AnimatedCat
              mode="sitting"
              cycleMessages={SCENE_COPY.messenger.catLoopMessages}
              reducedMotion={reducedMotion}
              size={122}
            />
          </VintageEnvelope>
        </motion.div>

        {/* Right realistic sunflower — desktop/tablet side */}
        <div
          className="messenger-flower-side"
          style={{
            flexShrink: 0,
            zIndex: 16,
          }}
        >
          <Sunflower
            variant="right"
            message={SUNFLOWER_MESSAGES[1]}
            size={156}
            draggable={true}
            reducedMotion={reducedMotion}
          />
        </div>
      </div>

      {/* Mobile sunflower pair shown cleanly BELOW/OUTSIDE envelope on narrow screens */}
      <div
        className="messenger-flower-mobile"
        style={{
          position: 'relative',
          zIndex: 14,
          alignItems: 'flex-end',
          justifyContent: 'center',
          gap: '1.25rem',
          marginTop: '0.85rem',
          marginBottom: '-0.25rem',
        }}
      >
        <Sunflower
          variant="left"
          message={SUNFLOWER_MESSAGES[0]}
          size={92}
          draggable={true}
          reducedMotion={reducedMotion}
        />
        <Sunflower
          variant="right"
          message={SUNFLOWER_MESSAGES[1]}
          size={84}
          draggable={true}
          reducedMotion={reducedMotion}
        />
      </div>

      {/* Epigraph & primary CTA */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.3 }}
        style={{
          position: 'relative',
          zIndex: 12,
          marginTop: 'clamp(1.25rem, 3.5vw, 2rem)',
          textAlign: 'center',
          maxWidth: '460px',
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-calligraphy)',
            fontSize: 'clamp(2.2rem, 6.5vw, 2.95rem)',
            color: '#FAF1DE',
            lineHeight: 1.15,
            textShadow: '0 2px 14px rgba(18, 10, 5, 0.55)',
          }}
        >
          {SCENE_COPY.messenger.forLine}
        </p>

        <p
          style={{
            margin: '0.35rem 0 1.2rem',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.05rem, 3vw, 1.22rem)',
            color: 'rgba(245, 232, 207, 0.88)',
            letterSpacing: '0.02em',
          }}
        >
          “{SCENE_COPY.messenger.epigraph}”
        </p>

        <button
          type="button"
          onClick={openPasswordPrompt}
          className="vintage-btn vintage-btn--primary"
          aria-label="Open the letter for Bhumii"
        >
          <Lock size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>{SCENE_COPY.messenger.passwordButton}</span>
        </button>

        <p
          className={reducedMotion ? '' : 'tap-pulse'}
          style={{
            margin: '0.78rem 0 0',
            fontFamily: 'var(--font-hand)',
            fontSize: '1.15rem',
            color: 'rgba(248, 221, 164, 0.78)',
            letterSpacing: '0.04em',
          }}
        >
          {hasOpenedBefore ? 'Tap the envelope to read again' : SCENE_COPY.messenger.tapHint}
        </p>
      </motion.div>

      {/* Delicate Vintage Password Modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowPasswordModal(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-dialog-title"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 60,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.25rem',
              background: 'rgba(20, 12, 7, 0.72)',
              backdropFilter: 'blur(5px)',
            }}
          >
            <motion.div
              key={shakeKey}
              initial={shakeKey > 0 ? { x: -10, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
              animate={
                shakeKey > 0
                  ? { x: [0, -9, 9, -6, 6, -2, 0] }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: shakeKey > 0 ? 0.38 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="parchment-sheet"
              style={{
                width: '100%',
                maxWidth: '390px',
                padding: 'clamp(1.6rem, 5vw, 2.2rem)',
                textAlign: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => setShowPasswordModal(false)}
                aria-label="Close password prompt"
                style={{
                  position: 'absolute',
                  top: '0.7rem',
                  right: '0.7rem',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '50%',
                  border: '1px solid rgba(99, 68, 44, 0.22)',
                  background: 'rgba(245, 232, 207, 0.65)',
                  color: 'var(--sepia-ink)',
                  cursor: 'pointer',
                  zIndex: 5,
                }}
              >
                <X size={17} />
              </button>

              <div style={{ position: 'relative', zIndex: 3 }}>
                {/* Small burgundy wax emblem */}
                <div
                  aria-hidden="true"
                  style={{
                    width: '48px',
                    height: '48px',
                    margin: '0 auto 0.85rem',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 30%, #A65442, #79392C 60%, #4E1F16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#F5E0C3',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 600,
                    boxShadow: '0 6px 14px rgba(42, 16, 10, 0.35)',
                  }}
                >
                  B
                </div>

                <h2
                  id="password-dialog-title"
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-calligraphy)',
                    fontWeight: 400,
                    fontSize: '2.15rem',
                    color: 'var(--sepia-ink)',
                    lineHeight: 1.1,
                  }}
                >
                  {SCENE_COPY.messenger.passwordTitle}
                </h2>

                <p
                  style={{
                    margin: '0.55rem 0 1.25rem',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1rem',
                    lineHeight: 1.48,
                    color: 'var(--sepia-soft)',
                  }}
                >
                  {SCENE_COPY.messenger.passwordPrompt}
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  <label htmlFor="letter-password-input" className="sr-only">
                    Password to open the letter
                  </label>
                  <input
                    ref={inputRef}
                    id="letter-password-input"
                    type="password"
                    autoComplete="off"
                    autoCapitalize="words"
                    spellCheck={false}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder={SCENE_COPY.messenger.passwordPlaceholder}
                    style={{
                      width: '100%',
                      padding: '0.78rem 1rem',
                      minHeight: '46px',
                      borderRadius: '6px',
                      border: error
                        ? '1.5px solid #963322'
                        : '1px solid rgba(99, 68, 44, 0.42)',
                      background: 'rgba(255, 250, 238, 0.85)',
                      color: 'var(--sepia-ink)',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.08rem',
                      textAlign: 'center',
                      letterSpacing: '0.1em',
                      boxShadow: 'inset 0 2px 6px rgba(99, 68, 44, 0.1)',
                    }}
                  />

                  <div style={{ minHeight: '1.55rem', marginTop: '0.45rem' }}>
                    {error ? (
                      <p
                        role="alert"
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-hand)',
                          fontSize: '1.1rem',
                          color: '#8D2D1E',
                          fontWeight: 600,
                        }}
                      >
                        {error}
                      </p>
                    ) : (
                      <p
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-serif)',
                          fontStyle: 'italic',
                          fontSize: '0.88rem',
                          color: 'rgba(99, 68, 44, 0.72)',
                        }}
                      >
                        {SCENE_COPY.messenger.passwordHint}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="vintage-btn vintage-btn--primary"
                    style={{ width: '100%', marginTop: '0.65rem' }}
                  >
                    Break the seal &amp; open
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Responsive sunflower placement rule scoped cleanly */}
      <style>{`
        .messenger-flower-side { display: block; }
        .messenger-flower-mobile { display: none; }
        @media (max-width: 780px) {
          .messenger-flower-side { display: none; }
          .messenger-flower-mobile { display: flex; }
        }
      `}</style>
    </section>
  );
}
