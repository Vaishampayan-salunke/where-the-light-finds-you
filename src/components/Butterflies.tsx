import { motion } from 'framer-motion';

interface ButterfliesProps {
  reducedMotion?: boolean;
  variant?: 'letter' | 'meadow';
}

export function Butterflies({ reducedMotion = false, variant = 'letter' }: ButterfliesProps) {
  if (reducedMotion) return null;

  const paths =
    variant === 'meadow'
      ? [
          {
            id: 'b1',
            initial: { x: '8vw', y: '56vh', opacity: 0 },
            animate: {
              x: ['8vw', '24vw', '46vw', '68vw', '94vw'],
              y: ['56vh', '46vh', '52vh', '38vh', '44vh'],
              opacity: [0, 0.9, 0.92, 0.88, 0],
              rotate: [8, -6, 5, -9, 6],
            },
            duration: 24,
            delay: 1,
            size: 26,
          },
          {
            id: 'b2',
            initial: { x: '92vw', y: '34vh', opacity: 0 },
            animate: {
              x: ['92vw', '74vw', '58vw', '32vw', '6vw'],
              y: ['34vh', '42vh', '30vh', '44vh', '36vh'],
              opacity: [0, 0.85, 0.88, 0.82, 0],
              rotate: [-12, 8, -5, 7, -8],
            },
            duration: 28,
            delay: 5.5,
            size: 22,
          },
        ]
      : [
          {
            id: 'lb1',
            initial: { x: '4vw', y: '28vh', opacity: 0 },
            animate: {
              x: ['4vw', '12vw', '7vw', '15vw', '5vw'],
              y: ['28vh', '22vh', '36vh', '26vh', '18vh'],
              opacity: [0, 0.78, 0.82, 0.7, 0],
              rotate: [10, -8, 6, -5, 8],
            },
            duration: 22,
            delay: 2.5,
            size: 20,
          },
        ];

  return (
    <div
      className="butterfly-layer no-print"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 14,
        overflow: 'hidden',
      }}
    >
      {paths.map((b) => (
        <motion.div
          key={b.id}
          initial={b.initial}
          animate={b.animate}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: b.size,
            height: b.size,
            filter: 'drop-shadow(0 4px 8px rgba(48, 34, 24, 0.3))',
          }}
        >
          <svg viewBox="0 0 40 40" width={b.size} height={b.size}>
            <g transform="translate(20,20)">
              <g
                className="butterfly-wing"
                style={{
                  transformOrigin: '0px 0px',
                  animation: 'butterflyFlutter 0.34s ease-in-out infinite',
                }}
              >
                <path
                  d="M0,-2 C-9,-14 -18,-10 -15,-1 C-13,4 -6,4 0,1 Z"
                  fill="#F6D57C"
                  stroke="#9C6A24"
                  strokeWidth="0.6"
                  opacity="0.92"
                />
                <path
                  d="M0,1 C-7,3 -12,10 -7,14 C-3,16 -1,9 0,3 Z"
                  fill="#E8B851"
                  stroke="#9C6A24"
                  strokeWidth="0.5"
                  opacity="0.88"
                />
                <path
                  d="M0,-2 C9,-14 18,-10 15,-1 C13,4 6,4 0,1 Z"
                  fill="#F6D57C"
                  stroke="#9C6A24"
                  strokeWidth="0.6"
                  opacity="0.92"
                />
                <path
                  d="M0,1 C7,3 12,10 7,14 C3,16 1,9 0,3 Z"
                  fill="#E8B851"
                  stroke="#9C6A24"
                  strokeWidth="0.5"
                  opacity="0.88"
                />
              </g>
              <ellipse cx="0" cy="1" rx="1.1" ry="6.2" fill="#5A3B22" />
            </g>
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
