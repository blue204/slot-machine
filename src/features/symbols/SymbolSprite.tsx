import type { ReactNode } from 'react'
import { SYMBOL_IDS, type SymbolId } from '../../contract/symbols'
import styles from './SymbolSprite.module.css'

const OUTLINE = '#2a1a12'
const SW = 2.5
const LEAF: Three = ['#b6f07a', '#3fae49', '#1b6b2a']
const GOLD: Three = ['#fff1a8', '#f5c542', '#a8770a']

type Three = [highlight: string, base: string, shadow: string]

export const symbolHref = (id: SymbolId) => `#symbol-${id}`

const url = (id: string) => `url(#${id})`

const outlined = { stroke: OUTLINE, strokeWidth: SW, strokeLinejoin: 'round' as const }

function Radial({ id, colors }: { id: string; colors: Three }) {
  return (
    <radialGradient id={id} cx="38%" cy="32%" r="75%" fx="30%" fy="24%">
      <stop offset="0" stopColor={colors[0]} />
      <stop offset="0.55" stopColor={colors[1]} />
      <stop offset="1" stopColor={colors[2]} />
    </radialGradient>
  )
}

function Linear({ id, colors }: { id: string; colors: Three }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={colors[0]} />
      <stop offset="0.5" stopColor={colors[1]} />
      <stop offset="1" stopColor={colors[2]} />
    </linearGradient>
  )
}

function Shine({
  cx,
  cy,
  rx,
  ry,
  rotate = -30,
  opacity = 0.6,
}: {
  cx: number
  cy: number
  rx: number
  ry: number
  rotate?: number
  opacity?: number
}) {
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill="#fff"
      opacity={opacity}
      transform={`rotate(${rotate} ${cx} ${cy})`}
    />
  )
}

function SymbolDef({ id, children }: { id: SymbolId; children: ReactNode }) {
  return (
    <symbol id={`symbol-${id}`} viewBox="0 0 100 100">
      {children}
    </symbol>
  )
}

function Gradients() {
  return (
    <defs>
      <Linear id="g-leaf" colors={LEAF} />
      <Linear id="g-gold-linear" colors={GOLD} />
      <Radial id="g-cherry" colors={['#ff9a8f', '#e01b2f', '#6e0016']} />
      <Radial id="g-lemon" colors={['#fffbd1', '#ffd60a', '#b88a00']} />
      <Radial id="g-orange" colors={['#ffd9a0', '#ff9800', '#b85400']} />
      <Radial id="g-plum" colors={['#d9a6ff', '#7b1fa2', '#33084d']} />
      <Linear id="g-rind" colors={['#5fbf4f', '#2e7d32', '#14451a']} />
      <Radial id="g-flesh" colors={['#ff8a8a', '#f2283c', '#b0102a']} />
      <Radial id="g-grape" colors={['#c7a3ff', '#6a1b9a', '#2c0645']} />
      <Linear id="g-bar" colors={['#4a4a4a', '#141414', '#000']} />
      <Linear id="g-seven" colors={['#ff6b6b', '#e0102a', '#8a0016']} />
      <Radial id="g-bell" colors={['#fff6c2', '#f5c542', '#9c6a00']} />
      <Linear id="g-horseshoe" colors={['#fff1a8', '#e0aa2e', '#8a5a00']} />
      <Radial id="g-star" colors={['#fff6c2', '#ffc61a', '#b07800']} />
      <Radial id="g-clover" colors={['#c4f59a', '#34a548', '#145c22']} />
      <Radial id="g-heart" colors={['#ff9a9a', '#e3122d', '#7a0014']} />
    </defs>
  )
}

function Cherry() {
  return (
    <SymbolDef id="cherry">
      <path
        d="M32 56 C35 40 47 27 60 17 M66 60 C65 44 63 30 60 17"
        fill="none"
        stroke="#5d3a1a"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path d="M60 17 C66 5 82 4 90 10 C83 21 68 24 60 17 Z" fill={url('g-leaf')} {...outlined} />
      <path
        d="M62 16 C70 12 78 10 87 10"
        fill="none"
        stroke="#1b6b2a"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <circle cx={32} cy={69} r={17} fill={url('g-cherry')} {...outlined} />
      <circle cx={66} cy={73} r={17} fill={url('g-cherry')} {...outlined} />
      <Shine cx={26} cy={62} rx={5} ry={3.2} />
      <Shine cx={60} cy={66} rx={5} ry={3.2} />
    </SymbolDef>
  )
}

function Lemon() {
  return (
    <SymbolDef id="lemon">
      <g transform="rotate(-18 50 50)">
        <path
          d="M8 50 Q13 44 20 42 C28 24 72 22 82 40 Q89 44 92 50 Q89 56 82 60 C72 78 28 78 20 58 Q13 56 8 50 Z"
          fill={url('g-lemon')}
          {...outlined}
        />
        <Shine cx={38} cy={38} rx={12} ry={4.5} rotate={-8} opacity={0.55} />
        <g fill="#b88a00" opacity={0.25}>
          <circle cx={56} cy={56} r={1.2} />
          <circle cx={64} cy={50} r={1.2} />
          <circle cx={48} cy={62} r={1.2} />
          <circle cx={70} cy={58} r={1.2} />
          <circle cx={40} cy={54} r={1.2} />
        </g>
      </g>
    </SymbolDef>
  )
}

function Orange() {
  return (
    <SymbolDef id="orange">
      <circle cx={50} cy={57} r={33} fill={url('g-orange')} {...outlined} />
      <g fill="#b85400" opacity={0.28}>
        <circle cx={60} cy={62} r={1.3} />
        <circle cx={68} cy={52} r={1.3} />
        <circle cx={52} cy={74} r={1.3} />
        <circle cx={70} cy={70} r={1.3} />
        <circle cx={42} cy={66} r={1.3} />
        <circle cx={60} cy={44} r={1.3} />
      </g>
      <path d="M50 25 L49 19" stroke="#5d3a1a" strokeWidth={3} strokeLinecap="round" />
      <path d="M50 24 C56 10 72 8 82 12 C76 25 60 29 50 24 Z" fill={url('g-leaf')} {...outlined} />
      <path
        d="M53 23 C62 18 70 15 79 13"
        fill="none"
        stroke="#1b6b2a"
        strokeWidth={1.4}
        strokeLinecap="round"
      />
      <Shine cx={37} cy={43} rx={9} ry={5} />
    </SymbolDef>
  )
}

function Plum() {
  return (
    <SymbolDef id="plum">
      <g transform="rotate(12 50 55)">
        <path
          d="M50 24 C74 22 86 40 84 58 C82 78 66 89 50 89 C34 89 18 78 16 58 C14 40 26 24 50 24 Z"
          fill={url('g-plum')}
          {...outlined}
        />
        <path
          d="M50 26 C43 44 43 68 50 87"
          fill="none"
          stroke="#2a0640"
          strokeWidth={2}
          opacity={0.45}
          strokeLinecap="round"
        />
        <path
          d="M50 25 C50 18 52 13 56 9"
          fill="none"
          stroke="#5d3a1a"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path d="M54 13 C62 4 76 4 82 9 C75 18 62 19 54 13 Z" fill={url('g-leaf')} {...outlined} />
        <Shine cx={34} cy={45} rx={8} ry={4.5} rotate={-50} />
      </g>
    </SymbolDef>
  )
}

function Watermelon() {
  return (
    <SymbolDef id="watermelon">
      <g transform="translate(0 6) rotate(-10 50 32)">
        <path d="M8 32 A42 42 0 0 0 92 32 Z" fill={url('g-rind')} {...outlined} />
        <path d="M13 32 A37 37 0 0 0 87 32 Z" fill="#eaf7cf" />
        <path d="M17 32 A33 33 0 0 0 83 32 Z" fill={url('g-flesh')} />
        <path d="M8 32 H92" stroke={OUTLINE} strokeWidth={SW} strokeLinecap="round" />
        <g fill="#1e1410">
          <ellipse cx={33} cy={44} rx={2} ry={3.4} transform="rotate(-35 33 44)" />
          <ellipse cx={50} cy={50} rx={2} ry={3.4} />
          <ellipse cx={67} cy={44} rx={2} ry={3.4} transform="rotate(35 67 44)" />
          <ellipse cx={42} cy={57} rx={2} ry={3.4} transform="rotate(-15 42 57)" />
          <ellipse cx={58} cy={57} rx={2} ry={3.4} transform="rotate(15 58 57)" />
          <ellipse cx={50} cy={39} rx={2} ry={3.4} />
        </g>
        <path
          d="M22 36 Q30 48 40 52"
          fill="none"
          stroke="#fff"
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.45}
        />
      </g>
    </SymbolDef>
  )
}

const GRAPES: [number, number][] = [
  [50, 78],
  [39, 60],
  [61, 60],
  [28, 42],
  [50, 42],
  [72, 42],
]

function Grapes() {
  return (
    <SymbolDef id="grapes">
      <path
        d="M50 32 C50 22 52 15 56 9"
        fill="none"
        stroke="#5d3a1a"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <path d="M53 18 C58 6 76 3 86 9 C79 21 63 24 53 18 Z" fill={url('g-leaf')} {...outlined} />
      {GRAPES.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={11.5} fill={url('g-grape')} {...outlined} />
          <Shine cx={cx - 4} cy={cy - 4} rx={3.2} ry={2} opacity={0.55} />
        </g>
      ))}
    </SymbolDef>
  )
}

function Bar({ id, count }: { id: SymbolId; count: 1 | 2 | 3 }) {
  const height = count === 1 ? 32 : count === 2 ? 26 : 22
  const gap = 5
  const top = 50 - (count * height + (count - 1) * gap) / 2
  return (
    <SymbolDef id={id}>
      {Array.from({ length: count }, (_, i) => {
        const y = top + i * (height + gap)
        return (
          <g key={y}>
            <rect
              x={8}
              y={y}
              width={84}
              height={height}
              rx={5}
              fill={url('g-bar')}
              stroke={url('g-gold-linear')}
              strokeWidth={3}
            />
            <text
              x={50}
              y={y + height / 2}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#fff"
              fontFamily="Bungee, sans-serif"
              fontSize={height * 0.62}
              letterSpacing={height * 0.04}
            >
              BAR
            </text>
          </g>
        )
      })}
    </SymbolDef>
  )
}

const SEVEN_D = 'M18 14 H84 V29 C69 44 59 62 55 88 H31 C35 64 45 46 59 31 H18 Z'

function LuckySeven() {
  return (
    <SymbolDef id="lucky-7">
      <path d={SEVEN_D} fill="none" stroke={OUTLINE} strokeWidth={11} strokeLinejoin="round" />
      <path
        d={SEVEN_D}
        fill="none"
        stroke={url('g-gold-linear')}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path d={SEVEN_D} fill={url('g-seven')} />
      <path d="M23 19 H78" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    </SymbolDef>
  )
}

function Bell() {
  return (
    <SymbolDef id="bell">
      <circle cx={50} cy={84} r={7} fill={url('g-bell')} {...outlined} />
      <circle cx={50} cy={13} r={5} fill={url('g-bell')} {...outlined} />
      <path
        d="M50 16 C34 16 28 30 28 45 C28 60 24 68 15 75 H85 C76 68 72 60 72 45 C72 30 66 16 50 16 Z"
        fill={url('g-bell')}
        {...outlined}
      />
      <rect x={12} y={73} width={76} height={9} rx={4.5} fill={url('g-bell')} {...outlined} />
      <path
        d="M39 25 C34 33 34 47 33 60"
        fill="none"
        stroke="#fff"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.55}
      />
    </SymbolDef>
  )
}

const HORSESHOE_HOLES: [number, number][] = [
  [28, 30],
  [28, 44],
  [34.4, 67.6],
  [65.6, 67.6],
  [72, 44],
  [72, 30],
]

function Horseshoe() {
  return (
    <SymbolDef id="horseshoe">
      <g transform="translate(0 2)">
        <path d="M28 15 V52 A22 22 0 0 0 72 52 V15" fill="none" stroke={OUTLINE} strokeWidth={20} />
        <path
          d="M28 17.5 V52 A22 22 0 0 0 72 52 V17.5"
          fill="none"
          stroke={url('g-horseshoe')}
          strokeWidth={15}
        />
        {HORSESHOE_HOLES.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.1} fill={OUTLINE} />
        ))}
        <path d="M24 22 V50" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
      </g>
    </SymbolDef>
  )
}

const DIAMOND_FACETS: [string, string][] = [
  ['12,40 30,22 40,40', '#bfefff'],
  ['30,22 50,22 40,40', '#e8fbff'],
  ['50,22 60,40 40,40', '#8fdcf7'],
  ['50,22 70,22 60,40', '#d6f6ff'],
  ['70,22 88,40 60,40', '#7fd0f0'],
  ['12,40 40,40 50,86', '#5ec3ec'],
  ['40,40 60,40 50,86', '#a8e6fa'],
  ['60,40 88,40 50,86', '#2f8fc4'],
]

function Diamond() {
  return (
    <SymbolDef id="diamond">
      {DIAMOND_FACETS.map(([points, fill]) => (
        <polygon
          key={points}
          points={points}
          fill={fill}
          stroke="#ffffff"
          strokeWidth={0.8}
          strokeOpacity={0.7}
          strokeLinejoin="round"
        />
      ))}
      <polygon
        points="12,40 30,22 70,22 88,40 50,86"
        fill="none"
        stroke="#0d3b66"
        strokeWidth={SW}
        strokeLinejoin="round"
      />
      <path d="M33 27 L38 27" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
    </SymbolDef>
  )
}

function Star() {
  return (
    <SymbolDef id="star">
      <polygon
        points="50,10 60.6,37.6 90,38.8 67,57.2 74.7,85.6 50,69.4 25.3,85.6 33,57.2 10,38.8 39.4,37.6"
        fill={url('g-star')}
        {...outlined}
        strokeWidth={3}
      />
      <polygon points="50,24 55,40 50,52 45,40" fill="#fff" opacity={0.35} />
    </SymbolDef>
  )
}

const CLOVER_LEAF =
  'M0 0 C-4 -8 -19 -13 -19 -25 C-19 -33 -11 -37 -5.5 -33 C-2.5 -31 0 -28 0 -25 C0 -28 2.5 -31 5.5 -33 C11 -37 19 -33 19 -25 C19 -13 4 -8 0 0 Z'

function FourLeafClover() {
  return (
    <SymbolDef id="four-leaf-clover">
      <path
        d="M50 46 C54 64 60 80 72 92"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path
        d="M50 46 C54 64 60 80 72 92"
        fill="none"
        stroke="#2e8b3a"
        strokeWidth={4}
        strokeLinecap="round"
      />
      {[45, 135, 225, 315].map((angle) => (
        <path
          key={angle}
          d={CLOVER_LEAF}
          transform={`translate(50 46) rotate(${angle})`}
          fill={url('g-clover')}
          {...outlined}
        />
      ))}
      <circle cx={50} cy={46} r={3} fill="#145c22" />
    </SymbolDef>
  )
}

function Heart() {
  return (
    <SymbolDef id="heart">
      <path
        d="M50 86 C20 64 9 48 9 33 C9 20 19 12 31 12 C40 12 46 18 50 25 C54 18 60 12 69 12 C81 12 91 20 91 33 C91 48 80 64 50 86 Z"
        fill={url('g-heart')}
        {...outlined}
      />
      <Shine cx={28} cy={28} rx={9} ry={5} rotate={-35} />
    </SymbolDef>
  )
}

const ART: Record<SymbolId, () => ReactNode> = {
  cherry: Cherry,
  lemon: Lemon,
  orange: Orange,
  plum: Plum,
  watermelon: Watermelon,
  grapes: Grapes,
  bar: () => <Bar id="bar" count={1} />,
  'double-bar': () => <Bar id="double-bar" count={2} />,
  'triple-bar': () => <Bar id="triple-bar" count={3} />,
  'lucky-7': LuckySeven,
  bell: Bell,
  horseshoe: Horseshoe,
  diamond: Diamond,
  star: Star,
  'four-leaf-clover': FourLeafClover,
  heart: Heart,
}

export function SymbolSprite() {
  return (
    <svg className={styles.sprite} aria-hidden focusable="false">
      <Gradients />
      {SYMBOL_IDS.map((id) => {
        const Art = ART[id]
        return <Art key={id} />
      })}
    </svg>
  )
}
