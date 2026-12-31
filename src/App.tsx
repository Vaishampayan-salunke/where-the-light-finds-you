import { AnimatePresence, MotionConfig } from 'framer-motion';
import { SceneTransition } from './components/SceneTransition';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSceneManager } from './hooks/useSceneManager';
import { DreamArrival } from './scenes/DreamArrival';
import { EnvelopeOpening } from './scenes/EnvelopeOpening';
import { FinalMeadow } from './scenes/FinalMeadow';
import { LetterScene } from './scenes/LetterScene';
import { LittleMessenger } from './scenes/LittleMessenger';

export function App() {
  const reducedMotion = useReducedMotion();
  const {
    scene,
    hasOpenedBefore,
    isPageVisible,
    goToMessenger,
    startOpening,
    goToLetter,
    goToMeadow,
    replayExperience,
  } = useSceneManager(reducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      <div className={isPageVisible ? '' : 'paused-animations'}>
        {/* Subtle organic film grain */}
        <div className="film-grain no-print" aria-hidden="true" />

        <main>
          <AnimatePresence mode="wait">
            {scene === 'arrival' && (
              <SceneTransition sceneKey="arrival" reducedMotion={reducedMotion}>
                <DreamArrival
                  onComplete={goToMessenger}
                  reducedMotion={reducedMotion}
                  isPageVisible={isPageVisible}
                />
              </SceneTransition>
            )}

            {scene === 'messenger' && (
              <SceneTransition sceneKey="messenger" reducedMotion={reducedMotion}>
                <LittleMessenger
                  onUnlockSuccess={startOpening}
                  hasOpenedBefore={hasOpenedBefore}
                  reducedMotion={reducedMotion}
                  isPageVisible={isPageVisible}
                />
              </SceneTransition>
            )}

            {scene === 'opening' && (
              <SceneTransition sceneKey="opening" reducedMotion={reducedMotion}>
                <EnvelopeOpening
                  reducedMotion={reducedMotion}
                  isPageVisible={isPageVisible}
                />
              </SceneTransition>
            )}

            {scene === 'letter' && (
              <SceneTransition sceneKey="letter" reducedMotion={reducedMotion}>
                <LetterScene
                  onContinueToMeadow={goToMeadow}
                  reducedMotion={reducedMotion}
                  isPageVisible={isPageVisible}
                />
              </SceneTransition>
            )}

            {scene === 'meadow' && (
              <SceneTransition sceneKey="meadow" reducedMotion={reducedMotion}>
                <FinalMeadow
                  onReadAgain={goToLetter}
                  onReplay={replayExperience}
                  reducedMotion={reducedMotion}
                  isPageVisible={isPageVisible}
                />
              </SceneTransition>
            )}
          </AnimatePresence>
        </main>

        {/* Discreet keepsake footer */}
        {(scene === 'messenger' || scene === 'letter' || scene === 'meadow') && (
          <footer
            className={`site-footer no-print ${scene === 'letter' ? 'site-footer--flow' : 'site-footer--fixed'}`}
          >
            Built by Vaishampayan <span aria-label="white heart">🤍</span>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
