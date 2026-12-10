const TIRE = "#22252a";

function Wheel({ cx, cy, r = 17 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={TIRE} />
      <circle cx={cx} cy={cy} r={r * 0.42} fill="#a7adb3" />
    </g>
  );
}

export function AugerMachine({ x, drill, spin }: { x: number; drill: number; spin: number }) {
  const drop = drill * 28;
  return (
    <g transform={`translate(${x} 764)`}>
      <defs>
        <pattern id="fs-flights" width="14" height="10" patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${spin % 10})`}>
          <rect width="14" height="10" fill="#7d858c" />
          <path d="M0 8 L14 2" stroke="#c7cdd2" strokeWidth={3} />
        </pattern>
        <clipPath id="fs-auger-clip">
          <rect x={-40} y={-200} width={80} height={176} />
        </clipPath>
      </defs>
      <ellipse cx={-100} cy={2} rx={90} ry={7} fill="#000" opacity={0.15} />
      <rect x={-172} y={-28} width={136} height={28} rx={14} fill="#2b2b2b" />
      {[-156, -122, -88, -54].map((cx) => (
        <circle key={cx} cx={cx} cy={-14} r={8} fill="#5c6166" />
      ))}
      <rect x={-166} y={-82} width={118} height={56} rx={9} fill="#f2b632" />
      <rect x={-166} y={-44} width={118} height={8} fill="#d99a1d" />
      <rect x={-154} y={-132} width={72} height={52} rx={6} fill="#2f3337" />
      <rect x={-146} y={-125} width={56} height={38} rx={3} fill="#a8d8f0" opacity={0.85} />
      <rect x={-160} y={-138} width={84} height={9} rx={3} fill="#f2b632" />
      <line x1={-70} y1={-62} x2={-2} y2={-104 + drop} stroke="#d99a1d" strokeWidth={13} strokeLinecap="round" />
      <g clipPath="url(#fs-auger-clip)">
        <rect x={-7} y={-96 + drop} width={14} height={80} fill="url(#fs-flights)" />
        <polygon points={`-7,${-16 + drop} 7,${-16 + drop} 0,${-4 + drop}`} fill="#7d858c" />
      </g>
      <rect x={-14} y={-118 + drop} width={28} height={24} rx={4} fill="#3b3f44" />
      {drill > 0.25 && (
        <g fill="#6b4a2f">
          <circle cx={-18} cy={-28 - drill * 8} r={4} />
          <circle cx={20} cy={-32 - drill * 10} r={3} />
          <circle cx={14} cy={-24 - drill * 4} r={5} />
        </g>
      )}
    </g>
  );
}

export function ConcreteTruck({ x, spin, chute }: { x: number; spin: number; chute: number }) {
  return (
    <g transform={`translate(${x} 676)`}>
      <defs>
        <pattern id="fs-drum" width="44" height="44" patternUnits="userSpaceOnUse" patternTransform={`rotate(32) translate(${spin % 44} 0)`}>
          <rect width="44" height="44" fill="#ece7dd" />
          <rect width="16" height="44" fill="#c2672d" />
        </pattern>
      </defs>
      <ellipse cx={170} cy={2} rx={175} ry={8} fill="#000" opacity={0.15} />
      <rect x={10} y={-44} width={325} height={16} rx={3} fill="#2f3337" />
      <rect x={64} y={-80} width={14} height={40} fill="#4b5056" />
      <rect x={210} y={-84} width={14} height={44} fill="#4b5056" />
      <g transform="translate(140 -104) rotate(-10)">
        <ellipse cx={0} cy={0} rx={112} ry={50} fill="url(#fs-drum)" stroke="#5b5f63" strokeWidth={3} />
        <ellipse cx={-104} cy={4} rx={10} ry={26} fill="#5b5f63" />
      </g>
      <g transform={`rotate(${chute} 22 -72)`}>
        <rect x={-46} y={-76} width={70} height={10} rx={3} fill="#8a9096" />
      </g>
      <rect x={250} y={-122} width={86} height={82} rx={10} fill="#f8f6f1" stroke="#c9c3b6" strokeWidth={2} />
      <path d="M292 -112 h34 a6 6 0 0 1 6 6 v26 h-40 z" fill="#a8d8f0" />
      <rect x={256} y={-72} width={34} height={20} rx={3} fill="#1d3a2b" />
      <text x={273} y={-58} textAnchor="middle" fontSize={8} fontWeight={800} fill="#fff" fontFamily="var(--font-archivo), sans-serif">
        INFINITY
      </text>
      <rect x={330} y={-54} width={10} height={10} rx={2} fill="#f2d48a" />
      <Wheel cx={56} cy={-14} />
      <Wheel cx={100} cy={-14} />
      <Wheel cx={290} cy={-14} />
    </g>
  );
}

export function Flatbed({ x, remaining }: { x: number; remaining: number }) {
  return (
    <g transform={`translate(${x} 884)`}>
      <ellipse cx={180} cy={2} rx={190} ry={7} fill="#000" opacity={0.18} />
      <rect x={0} y={-104} width={92} height={84} rx={12} fill="#1d3a2b" />
      <path d="M8 -96 h40 v32 h-46 v-22 a10 10 0 0 1 6 -10 z" fill="#a8d8f0" />
      <text x={66} y={-50} textAnchor="middle" fontSize={9} fontWeight={800} fill="#fff" fontFamily="var(--font-archivo), sans-serif">
        INFINITY
      </text>
      <text x={66} y={-40} textAnchor="middle" fontSize={6.5} fontWeight={700} fill="#e9b98d" fontFamily="var(--font-archivo), sans-serif" letterSpacing={1}>
        FENCING NW
      </text>
      <rect x={-6} y={-36} width={12} height={10} rx={2} fill="#f2d48a" />
      <rect x={88} y={-48} width={290} height={16} rx={2} fill="#5a4632" />
      <rect x={88} y={-32} width={290} height={10} fill="#2f3337" />
      {Array.from({ length: remaining }, (_, i) => (
        <rect
          key={i}
          x={102 + (i % 2) * 6}
          y={-56 - i * 7}
          width={260}
          height={7}
          rx={2}
          fill="url(#fs-steel)"
          stroke="#5e656c"
          strokeWidth={1}
        />
      ))}
      <Wheel cx={46} cy={-16} />
      <Wheel cx={270} cy={-16} />
      <Wheel cx={318} cy={-16} />
    </g>
  );
}

export function Worker({ x, swing, opacity, flip = false }: { x: number; swing: number; opacity: number; flip?: boolean }) {
  if (opacity <= 0) return null;
  return (
    <g transform={`translate(${x} 800) scale(${flip ? -1 : 1} 1)`} opacity={opacity}>
      <ellipse cx={0} cy={2} rx={22} ry={5} fill="#000" opacity={0.15} />
      <rect x={-10} y={-44} width={8} height={44} rx={3} fill="#2f3b4c" />
      <rect x={2} y={-44} width={8} height={44} rx={3} fill="#2f3b4c" />
      <rect x={-12} y={2 - 6} width={12} height={6} rx={2} fill="#3a2a1d" />
      <rect x={2} y={-4} width={12} height={6} rx={2} fill="#3a2a1d" />
      <rect x={-13} y={-86} width={26} height={46} rx={7} fill="#ff8a1f" />
      <rect x={-13} y={-62} width={26} height={5} fill="#f6f39c" />
      <circle cx={0} cy={-98} r={11} fill="#e2a87c" />
      <path d="M-13 -100 a13 12 0 0 1 26 0 z" fill="#ffd23f" />
      <rect x={-15} y={-101} width={30} height={4} rx={2} fill="#f2be1d" />
      <g transform={`rotate(${swing} 10 -80)`}>
        <rect x={8} y={-82} width={26} height={7} rx={3} fill="#e2a87c" />
        <rect x={30} y={-96} width={4} height={26} fill="#6b4a2f" />
        <rect x={25} y={-100} width={14} height={8} rx={1} fill="#5c6166" />
      </g>
    </g>
  );
}

export function Homeowner({ x, wave }: { x: number; wave: number }) {
  return (
    <g transform={`translate(${x} 802)`}>
      <ellipse cx={0} cy={2} rx={22} ry={5} fill="#000" opacity={0.15} />
      <rect x={-10} y={-46} width={9} height={46} rx={3} fill="#3c5a86" />
      <rect x={1} y={-46} width={9} height={46} rx={3} fill="#3c5a86" />
      <rect x={-14} y={-90} width={28} height={48} rx={8} fill="#b5562a" />
      <rect x={-22} y={-86} width={9} height={36} rx={4} fill="#b5562a" />
      <circle cx={0} cy={-103} r={12} fill="#c98e66" />
      <path d="M-12 -106 a12 12 0 0 1 24 0 q-6 -6 -12 -4 q-6 -2 -12 4z" fill="#3b2a1d" />
      <path d="M-5 -100 q5 5 10 0" stroke="#3b2a1d" strokeWidth={2} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${wave} 12 -84)`}>
        <rect x={10} y={-120} width={9} height={40} rx={4} fill="#b5562a" />
        <circle cx={14.5} cy={-124} r={6} fill="#c98e66" />
      </g>
    </g>
  );
}

export function Dog({ x, hop, wag }: { x: number; hop: number; wag: number }) {
  return (
    <g transform={`translate(${x} ${800 - hop})`}>
      <ellipse cx={0} cy={2 + hop} rx={26} ry={5} fill="#000" opacity={0.12} />
      <g transform={`rotate(${wag} -26 -32)`}>
        <path d="M-26 -32 q-16 -10 -18 -28" stroke="#a8743f" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <rect x={-22} y={-14} width={7} height={16} rx={3} fill="#a8743f" />
      <rect x={-10} y={-14} width={7} height={16} rx={3} fill="#a8743f" />
      <rect x={8} y={-14} width={7} height={16} rx={3} fill="#a8743f" />
      <rect x={18} y={-14} width={7} height={16} rx={3} fill="#a8743f" />
      <ellipse cx={0} cy={-26} rx={30} ry={16} fill="#c48a4e" />
      <circle cx={30} cy={-44} r={14} fill="#c48a4e" />
      <ellipse cx={42} cy={-40} rx={9} ry={6} fill="#c48a4e" />
      <circle cx={49} cy={-42} r={3} fill="#2a1d14" />
      <ellipse cx={24} cy={-52} rx={5} ry={10} fill="#8a5a2e" transform="rotate(-20 24 -52)" />
      <circle cx={33} cy={-48} r={2.2} fill="#2a1d14" />
      <path d="M38 -36 q4 6 9 2" stroke="#d9534f" strokeWidth={3} fill="none" strokeLinecap="round" />
      <rect x={18} y={-36} width={12} height={4} rx={2} fill="#1d3a2b" />
    </g>
  );
}

export function Star({ cx, cy, r, scale }: { cx: number; cy: number; r: number; scale: number }) {
  if (scale <= 0) return null;
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    return `${Math.cos(a) * rr},${Math.sin(a) * rr}`;
  }).join(" ");
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <polygon points={pts} fill="#ffc531" stroke="#d99a1d" strokeWidth={2} strokeLinejoin="round" />
    </g>
  );
}

export function YardSign({ rise }: { rise: number }) {
  if (rise <= 0) return null;
  return (
    <g transform={`translate(330 ${806 + (1 - rise) * 120})`}>
      <clipPath id="fs-sign-clip">
        <rect x={-100} y={-200 - (1 - rise) * 120} width={200} height={200} />
      </clipPath>
      <g clipPath="url(#fs-sign-clip)">
        <rect x={-48} y={-60} width={5} height={60} fill="#5c6166" />
        <rect x={43} y={-60} width={5} height={60} fill="#5c6166" />
        <rect x={-62} y={-128} width={124} height={72} rx={6} fill="#1d3a2b" stroke="#f4efe4" strokeWidth={3} />
        <text x={0} y={-100} textAnchor="middle" fontSize={17} fontWeight={900} fill="#fff" fontFamily="var(--font-archivo), sans-serif">
          INFINITY
        </text>
        <text x={0} y={-84} textAnchor="middle" fontSize={9} fontWeight={700} fill="#e9b98d" letterSpacing={2} fontFamily="var(--font-archivo), sans-serif">
          FENCING NW
        </text>
        <text x={0} y={-66} textAnchor="middle" fontSize={8} fill="#fff" fontFamily="var(--font-inter), sans-serif">
          Nice fences. Nice people.
        </text>
      </g>
    </g>
  );
}
