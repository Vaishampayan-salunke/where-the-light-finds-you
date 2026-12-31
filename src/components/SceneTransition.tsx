import { motion } from 'framer-motion';

interface SceneTransitionProps {
  children: React.ReactNode;
  sceneKey: string;
  reducedMotion?: boolean;
  className?: string;
}

export function SceneTransition({
  children,
  sceneKey,
  reducedMotion = false,
  className = '',
}: SceneTransitionProps) {
  return (
    <motion.div
      key={sceneKey}
      className={className}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
      animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.01 }}
      transition={{ duration: reducedMotion ? 0.28 : 0.72, ease: [0.22, 1, 0.36, 1] }}
      style={{ position: 'relative', width: '100%', minHeight: '100dvh' }}
    >
      {children}
    </motion.div>
  );
}
