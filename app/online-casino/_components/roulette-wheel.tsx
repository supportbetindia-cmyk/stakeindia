// Decorative European roulette wheel (37 pockets in real wheel order), drawn in SVG.
// The wheel and ball spin via .wheel-spin / .ball-spin in globals.css.

const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
const OUTER = 186;
const INNER = 146;
const STEP = 360 / ORDER.length;

// point on a circle around (200, 200); 0deg = 12 o'clock
const pt = (radius: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(200 + radius * Math.cos(a)).toFixed(2)} ${(200 + radius * Math.sin(a)).toFixed(2)}`;
};

export default function RouletteWheel() {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className="h-full w-full">
      <circle cx="200" cy="200" r="198" fill="#08101e" stroke="#6a9fff" strokeOpacity="0.35" strokeWidth="2" />

      <g className="wheel-spin">
        {ORDER.map((num, i) => {
          const a0 = i * STEP - STEP / 2;
          const a1 = a0 + STEP;
          const fill = num === 0 ? "#2a62f4" : RED.has(num) ? "#c8102e" : "#08101e";
          return (
            <g key={num}>
              <path
                d={`M ${pt(OUTER, a0)} A ${OUTER} ${OUTER} 0 0 1 ${pt(OUTER, a1)} L ${pt(INNER, a1)} A ${INNER} ${INNER} 0 0 0 ${pt(INNER, a0)} Z`}
                fill={fill}
                stroke="#ffffff"
                strokeOpacity="0.18"
              />
              <text
                x="200"
                y={200 - OUTER + 25}
                transform={`rotate(${i * STEP} 200 200)`}
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#fff"
              >
                {num}
              </text>
            </g>
          );
        })}
        <circle cx="200" cy="200" r={INNER} fill="#0e1a2e" />
        <circle cx="200" cy="200" r="112" fill="#16233b" stroke="#6a9fff" strokeOpacity="0.3" />
        {[0, 45, 90, 135].map((deg) => (
          <line
            key={deg}
            x1="200"
            y1="96"
            x2="200"
            y2="304"
            transform={`rotate(${deg} 200 200)`}
            stroke="#6a9fff"
            strokeOpacity="0.55"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
        <circle cx="200" cy="200" r="30" fill="#6a9fff" />
        <circle cx="200" cy="200" r="12" fill="#08101e" />
      </g>

      <g className="ball-spin">
        <circle cx="200" cy={200 - 128} r="8" fill="#fff" />
        <circle cx="197" cy={200 - 131} r="2.5" fill="#dbe6ff" />
      </g>
    </svg>
  );
}
