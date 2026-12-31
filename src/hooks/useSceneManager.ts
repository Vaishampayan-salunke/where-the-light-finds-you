import { useCallback, useEffect, useRef, useState } from 'react';
import type { SceneId } from '../content/letter';

const STORAGE_KEY_OPENED = 'wtlfy_opened_2027';

export function useSceneManager(reducedMotion: boolean) {
  const [scene, setScene] = useState<SceneId>('arrival');
  const [hasOpenedBefore, setHasOpenedBefore] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_OPENED) === 'true';
    } catch {
      return false;
    }
  });
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [isPageVisible, setIsPageVisible] = useState<boolean>(true);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const markOpened = useCallback(() => {
    setHasOpenedBefore(true);
    try {
      localStorage.setItem(STORAGE_KEY_OPENED, 'true');
    } catch {
      // Storage may be unavailable in private browsing
    }
  }, []);

  const goToMessenger = useCallback(() => {
    clearPendingTimer();
    setIsTransitioning(false);
    setScene('messenger');
  }, [clearPendingTimer]);

  const startOpening = useCallback(() => {
    if (isTransitioning || scene === 'opening' || scene === 'letter') return;
    clearPendingTimer();
    setIsUnlocked(true);
    setIsTransitioning(true);
    setScene('opening');
    markOpened();

    const duration = reducedMotion ? 700 : 2850;
    timerRef.current = window.setTimeout(() => {
      setScene('letter');
      setIsTransitioning(false);
      timerRef.current = null;
    }, duration);
  }, [clearPendingTimer, isTransitioning, markOpened, reducedMotion, scene]);

  const goToLetter = useCallback(() => {
    clearPendingTimer();
    setIsTransitioning(false);
    setIsUnlocked(true);
    setScene('letter');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [clearPendingTimer, reducedMotion]);

  const goToMeadow = useCallback(() => {
    clearPendingTimer();
    setIsTransitioning(false);
    setScene('meadow');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [clearPendingTimer, reducedMotion]);

  const replayExperience = useCallback(() => {
    clearPendingTimer();
    setIsTransitioning(false);
    setIsUnlocked(false);
    setScene('arrival');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [clearPendingTimer]);

  return {
    scene,
    hasOpenedBefore,
    isUnlocked,
    isTransitioning,
    isPageVisible,
    goToMessenger,
    startOpening,
    goToLetter,
    goToMeadow,
    replayExperience,
  };
}
