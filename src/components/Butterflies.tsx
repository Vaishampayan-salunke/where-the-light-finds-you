import { motion } from 'framer-motion';

interface ButterfliesProps {
  reducedMotion?: boolean;
  variant?: 'letter' | 'meadow';
}

interface ButterflyConfig {
  id: string;
  color: 'gold' | 'blue' | 'sky';
  size: number;
  initial: { x: string; y: string; opacity: number };
  animate: {
    x: string[];
    y: string[];
    opacity: number[];
    rotate: number[];
  };
  duration: number;
  delay: number;
  flapSpeed: number;
}

/**
 * Larger, graceful drifting golden & Morpho-blue butterflies.
 * Always travel along the serene garden margins outside the letter text.
 */
export function Butterflies({ reducedMotion = false, variant = 'letter' }: ButterfliesProps) {
  if (reducedMotion) return null;

  const configs: ButterflyConfig[] =
    variant === 'meadow'
      ? [
          {
            id: 'm-blue-1',
            color: 'blue',
            size: 46,
            initial: { x: '6vw', y: '52vh', opacity: 0 },
            animate: {
              x: ['6vw', '24vw', '44vw', '68vw', '94vw'],
              y: ['52vh', '38vh', '46vh', '30vh', '42vh'],
              opacity: [0, 0.96, 0.95, 0.92, 0],
              rotate: [10, -8, 6, -10, 7],
            },
            duration: 21,
            delay: 0.6,
            flapSpeed: 0.28,
          },
          {
            id: 'm-gold-1',
            color: 'gold',
            size: 42,
            initial: { x: '93vw', y: '34vh', opacity: 0 },
            animate: {
              x: ['93vw', '74vw', '55vw', '32vw', '5vw'],
              y: ['34vh', '44vh', '28vh', '42vh', '32vh'],
              opacity: [0, 0.94, 0.96, 0.9, 0],
              rotate: [-12, 8, -6, 7, -8],
            },
            duration: 25,
            delay: 3.4,
            flapSpeed: 0.32,
          },
          {
            id: 'm-sky-1',
            color: 'sky',
            size: 36,
            initial: { x: '18vw', y: '68vh', opacity: 0 },
            animate: {
              x: ['18vw', '36vw', '52vw', '72vw', '88vw'],
              y: ['68vh', '58vh', '64vh', '50vh', '58vh'],
              opacity: [0, 0.9, 0.9, 0.85, 0],
              rotate: [6, -6, 8, -7, 4],
            },
            duration: 27,
            delay: 6.2,
            flapSpeed: 0.3,
          },
        ]
      : [
          {
            id: 'l-blue-left',
            color: 'blue',
            size: 48,
            initial: { x: '3vw', y: '24vh', opacity: 0 },
            animate: {
              x: ['3vw', '14vw', '7vw', '16vw', '4vw'],
              y: ['24vh', '16vh', '34vh', '46vh', '28vh'],
              opacity: [0, 0.96, 0.96, 0.9, 0],
              rotate: [12, -7, 8, -11, 9],
            },
            duration: 19,
            delay: 0.4,
            flapSpeed: 0.27,
          },
          {
            id: 'l-gold-right',
            color: 'gold',
            size: 44,
            initial: { x: '89vw', y: '20vh', opacity: 0 },
            animate: {
              x: ['89vw', '80vw', '88vw', '78vw', '90vw'],
              y: ['20vh', '34vh', '48vh', '30vh', '18vh'],
              opacity: [0, 0.94, 0.96, 0.9, 0],
              rotate: [-10, 8, -6, 9, -8],
            },
            duration: 22,
            delay: 1.4,
            flapSpeed: 0.31,
          },
          {
            id: 'l-sky-right',
            color: 'sky',
            size: 38,
            initial: { x: '84vw', y: '66vh', opacity: 0 },
            animate: {
              x: ['84vw', '76vw', '88vw', '80vw', '86vw'],
              y: ['66vh', '54vh', '62vh', '76vh', '64vh'],
              opacity: [0, 0.92, 0.94, 0.88, 0],
              rotate: [-8, 6, -10, 7, -5],
            },
            duration: 24,
            delay: 3.6,
            flapSpeed: 0.29,
          },
          {
            id: 'l-gold-left',
            color: 'gold',
            size: 36,
            initial: { x: '6vw', y: '72vh', opacity: 0 },
            animate: {
              x: ['6vw', '15vw', '9vw', '17vw', '5vw'],
              y: ['72vh', '60vh', '52vh', '68vh', '74vh'],
              opacity: [0, 0.9, 0.92, 0.86, 0],
              rotate: [8, -9, 6, -7, 10],
            },
            duration: 26,
            delay: 4.8,
            flapSpeed: 0.33,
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
      {configs.map((b) => (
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
            filter:
              b.color === 'blue'
                ? 'drop-shadow(0 6px 14px rgba(32, 92, 184, 0.48))'
                : b.color === 'sky'
                  ? 'drop-shadow(0 5px 12px rgba(72, 148, 224, 0.42))'
                  : 'drop-shadow(0 6px 12px rgba(130, 82, 20, 0.42))',
          }}
        >
          <ButterflySvg color={b.color} size={b.size} flapSpeed={b.flapSpeed} id={b.id} />
        </motion.div>
      ))}
    </div>
  );
}

function ButterflySvg({
  color,
  size,
  flapSpeed,
  id,
}: {
  color: 'gold' | 'blue' | 'sky';
  size: number;
  flapSpeed: number;
  id: string;
}) {
  const palette =
    color === 'blue'
      ? {
          upperA: '#68CEFF',
          upperB: '#216BE0',
          lowerA: '#4CA9FA',
          lowerB: '#184BA6',
          edge: '#162744',
          spot: '#E8F7FF',
          body: '#1A2438',
        }
      : color === 'sky'
        ? {
            upperA: '#B0E8FF',
            upperB: '#4A9FEE',
            lowerA: '#85D0FA',
            lowerB: '#2C70C4',
            edge: '#1D3354',
            spot: '#FFFFFF',
            body: '#223044',
          }
        : {
            upperA: '#FCE48B',
            upperB: '#E2A433',
            lowerA: '#F6CC64',
            lowerB: '#C47B1B',
            edge: '#5B3912',
            spot: '#FFF7DC',
            body: '#4A2E14',
          };

  return (
    <svg viewBox="0 0 64 64" width={size} height={size}>
      <defs>
        <linearGradient id={`bu-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.upperA} />
          <stop offset="100%" stopColor={palette.upperB} />
        </linearGradient>
        <linearGradient id={`bl-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.lowerA} />
          <stop offset="100%" stopColor={palette.lowerB} />
        </linearGradient>
      </defs>
      <g transform="translate(32,31)">
        <g
          className="butterfly-wing"
          style={{
            transformOrigin: '0px 0px',
            animation: `butterflyFlutter ${flapSpeed}s ease-in-out infinite`,
          }}
        >
          {/* Left upper wing */}
          <path
            d="M0,-3 C-12,-22 -28,-19 -26,-3 C-24,8 -10,7 0,1 Z"
            fill={`url(#bu-${id})`}
            stroke={palette.edge}
            strokeWidth="1.4"
          />
          <circle cx="-17" cy="-9" r="1.6" fill={palette.spot} opacity="0.88" />
          <circle cx="-21" cy="-3" r="1.2" fill={palette.spot} opacity="0.78" />
          <path
            d="M-3,-2 C-10,-8 -18,-9 -22,-4"
            fill="none"
            stroke={palette.edge}
            strokeWidth="0.6"
            opacity="0.35"
          />
          {/* Left lower wing */}
          <path
            d="M0,2 C-11,4 -21,15 -14,22 C-7,26 -1,14 0,4 Z"
            fill={`url(#bl-${id})`}
            stroke={palette.edge}
            strokeWidth="1.3"
          />
          <circle cx="-11" cy="16" r="1.2" fill={palette.spot} opacity="0.75" />

          {/* Right upper wing */}
          <path
            d="M0,-3 C12,-22 28,-19 26,-3 C24,8 10,7 0,1 Z"
            fill={`url(#bu-${id})`}
            stroke={palette.edge}
            strokeWidth="1.4"
          />
          <circle cx="17" cy="-9" r="1.6" fill={palette.spot} opacity="0.88" />
          <circle cx="21" cy="-3" r="1.2" fill={palette.spot} opacity="0.78" />
          <path
            d="M3,-2 C10,-8 18,-9 22,-4"
            fill="none"
            stroke={palette.edge}
            strokeWidth="0.6"
            opacity="0.35"
          />
          {/* Right lower wing */}
          <path
            d="M0,2 C11,4 21,15 14,22 C7,26 1,14 0,4 Z"
            fill={`url(#bl-${id})`}
            stroke={palette.edge}
            strokeWidth="1.3"
          />
          <circle cx="11" cy="16" r="1.2" fill={palette.spot} opacity="0.75" />
        </g>

        {/* Body & delicate antennae */}
        <ellipse cx="0" cy="2" rx="1.7" ry="10.5" fill={palette.body} />
        <circle cx="0" cy="-9" r="2.1" fill={palette.body} />
        <path
          d="M-0.8,-10 Q-5,-17 -7,-19 M0.8,-10 Q5,-17 7,-19"
          fill="none"
          stroke={palette.body}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
