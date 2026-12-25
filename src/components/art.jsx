import { motion } from 'framer-motion';

const draw = (delay = 0, repeat = false) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { duration: 1.6, delay, ease: 'easeInOut', ...(repeat ? { repeat: Infinity, repeatType: 'reverse', repeatDelay: 1.5 } : {}) },
});

/** Plots page – a blueprint of marked plots beside a road, drawn line by line */
export function BlueprintArt() {
  const lines = [
    'M60 120 H340 V300 H60 Z', 'M150 120 V300', 'M245 120 V300', 'M60 210 H340',
  ];
  return (
    <svg viewBox="0 0 440 380" className="h-full w-full" fill="none" stroke="#C49A35" strokeWidth="1.6" aria-hidden="true">
      {lines.map((d, i) => <motion.path key={d} d={d} {...draw(0.3 + i * 0.25)} />)}
      <motion.path d="M20 330 L420 250" strokeWidth="14" stroke="#C49A35" strokeOpacity="0.18" {...draw(1.2)} />
      <motion.path d="M20 330 L420 250" strokeDasharray="10 12" {...draw(1.4)} />
      {[[105, 165], [197, 165], [292, 165], [105, 255], [197, 255], [292, 255]].map(([x, y], i) => (
        <motion.rect key={i} x={x - 14} y={y - 14} width="28" height="28" rx="3" fill="#C49A35" stroke="none"
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0.35, 0.08] }} transition={{ duration: 3, delay: 1.5 + i * 0.35, repeat: Infinity, repeatDelay: 3 }} />
      ))}
      <motion.g initial={{ y: -60, opacity: 0 }} animate={{ y: [-60, 0, -8, 0], opacity: 1 }} transition={{ duration: 1.4, delay: 2 }}>
        <path d="M197 70 c-18 0 -30 13 -30 29 c0 22 30 48 30 48 s30 -26 30 -48 c0 -16 -12 -29 -30 -29 z" fill="#C49A35" stroke="none" />
        <circle cx="197" cy="99" r="10" fill="#06152F" stroke="none" />
      </motion.g>
    </svg>
  );
}

/** Location page – a route that draws across the page and drops pins */
export function RouteArt() {
  const stops = [[60, 300], [160, 200], [270, 250], [370, 120]];
  return (
    <svg viewBox="0 0 440 380" className="h-full w-full" fill="none" stroke="#C49A35" strokeWidth="2" aria-hidden="true">
      <motion.path d="M60 300 C100 220 120 190 160 200 S 240 290 270 250 S 330 110 370 120" strokeDasharray="4 10" strokeLinecap="round" {...draw(0.3, true)} />
      {stops.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} r="8" fill="#C49A35" stroke="none" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.6 + i * 0.5, type: 'spring' }} />
          <motion.circle cx={x} cy={y} r="8" animate={{ r: [8, 30], opacity: [0.8, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: 1 + i * 0.5 }} />
        </g>
      ))}
      <motion.circle r="5" fill="#fff" stroke="none" initial={{ cx: 60, cy: 300 }}
        animate={{ cx: [60, 160, 270, 370], cy: [300, 200, 250, 120] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
    </svg>
  );
}

/** Why Choose Us – concentric rotating rings around a skyscraper mark */
export function RingsArt() {
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" stroke="#C49A35" aria-hidden="true">
        <g className="origin-center animate-spin-slow" style={{ transformOrigin: '200px 200px' }}>
          <circle cx="200" cy="200" r="180" strokeDasharray="3 12" strokeWidth="2" />
        </g>
        <g className="origin-center animate-spin-slower" style={{ transformOrigin: '200px 200px', animationDirection: 'reverse' }}>
          <circle cx="200" cy="200" r="140" strokeDasharray="30 14" strokeWidth="1.5" strokeOpacity=".7" />
        </g>
        <circle cx="200" cy="200" r="100" strokeOpacity=".35" />
        <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          {[[165, 150, 34, 100], [199, 120, 40, 130], [243, 160, 30, 90]].map(([x, y, w, h], i) => (
            <motion.rect key={i} x={x} y={y} width={w} height={h} fill="#C49A35" fillOpacity={i === 1 ? 0.9 : 0.55} stroke="none"
              initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} style={{ transformOrigin: `${x}px ${y + h}px` }} transition={{ duration: 1, delay: 0.5 + i * 0.25, ease: 'easeOut' }} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}

/** FAQ – floating question bubbles */
export function QuestionArt() {
  const bubbles = [[80, 90, 34], [250, 70, 24], [330, 190, 40], [140, 220, 28], [250, 300, 32], [70, 320, 22]];
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden="true">
      {bubbles.map(([x, y, r], i) => (
        <motion.g key={i} animate={{ y: [0, -14, 0] }} transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}>
          <circle cx={x} cy={y} r={r} fill="#C49A35" fillOpacity="0.12" stroke="#C49A35" strokeWidth="1.5" />
          <text x={x} y={y + r * 0.35} textAnchor="middle" fontSize={r * 1.1} fill="#E3C46F" fontFamily="Cormorant Garamond, serif" fontWeight="700">?</text>
        </motion.g>
      ))}
    </svg>
  );
}

/** Contact – signal waves radiating from a pin */
export function WaveArt() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" stroke="#C49A35" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <motion.circle key={i} cx="200" cy="200" r="30" strokeWidth="2" animate={{ r: [30, 190], opacity: [0.7, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: i, ease: 'easeOut' }} />
      ))}
      <motion.g animate={{ y: [0, -8, 0] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M200 150 c-20 0 -34 15 -34 33 c0 25 34 54 34 54 s34 -29 34 -54 c0 -18 -14 -33 -34 -33 z" fill="#C49A35" stroke="none" />
        <circle cx="200" cy="183" r="11" fill="#06152F" stroke="none" />
      </motion.g>
    </svg>
  );
}
