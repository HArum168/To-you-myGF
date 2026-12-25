// ภาพประกอบของ Mission 02: ตัวละครแยกคน ฝน งานเทศกาล และสะพาน
import { asset } from '../config'
import type { ReactNode } from 'react'

const COUPLE = asset('images/characters/couple-illustration.png')
const INK = '#4a3530'
const SKIN = '#fbd3b9'
export const LINE = '#7b6a66'

export type Shoes = 'sneakers' | 'slippers' | 'bare'

// ทุกพิกัดในสองตัวละครนี้อ้างอิงภาพต้นฉบับ 1230 x 1278
function SlipperSole({ d, strap }: { d: string; strap: string }) {
  return (
    <>
      <path d={d} fill="none" stroke={INK} strokeWidth="34" strokeLinecap="round" />
      <path d={d} fill="none" stroke="#7fa3ae" strokeWidth="21" strokeLinecap="round" />
      <path d={strap} fill="none" stroke={INK} strokeWidth="27" strokeLinecap="round" />
      <path d={strap} fill="none" stroke="#a9cbd2" strokeWidth="15" strokeLinecap="round" />
    </>
  )
}

export function Girl({ shoes }: { shoes: 'sneakers' | 'slippers' }) {
  const swapped = shoes === 'slippers'
  return (
    <g>
      <clipPath id="m2-girl">
        <path d={`M190 180H598V385H588V445H645V700H600V${swapped ? '1052H462V1076H190' : '1260H190'}Z`} />
      </clipPath>
      {swapped && (
        <g stroke={INK} strokeWidth="7" strokeLinejoin="round">
          <path d="M481 1040L483 1125Q474 1172 505 1186H556Q574 1170 566 1140L540 1095L539 1040Z" fill={SKIN} />
          <path d="M381 1062L380 1130Q366 1180 388 1202H478Q500 1190 488 1162L449 1118L447 1062Z" fill={SKIN} />
          <SlipperSole d="M500 1192H572" strap="M494 1150L564 1146" />
          <SlipperSole d="M384 1212H496" strap="M384 1168L484 1164" />
        </g>
      )}
      <image href={COUPLE} width="1230" height="1278" clipPath="url(#m2-girl)" />
    </g>
  )
}

export function Boy({ shoes }: { shoes: 'slippers' | 'bare' }) {
  return (
    <g>
      <clipPath id="m2-boy">
        <path d="M615 110H1025V1173H985L925 1147L870 1150L836 1171L825 1170L770 1160L690 1136L640 1112V660L654 450V385L612 350Z" />
      </clipPath>
      <g stroke={INK} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M812 1120V1192Q750 1212 672 1204Q642 1196 652 1174Q672 1150 706 1130Z" fill={SKIN} />
        <path d="M978 1120V1200Q920 1220 860 1214Q836 1206 846 1182Q862 1156 884 1130Z" fill={SKIN} />
        <path d="M668 1180l12 8M684 1172l12 8M862 1190l12 8M878 1180l12 8" strokeWidth="5" />
        {shoes === 'slippers' && (
          <>
            <SlipperSole d="M660 1212H816" strap="M700 1158L738 1196" />
            <SlipperSole d="M856 1222H980" strap="M886 1166L922 1204" />
          </>
        )}
      </g>
      <image href={COUPLE} width="1230" height="1278" clipPath="url(#m2-boy)" />
    </g>
  )
}

export function Rain() {
  const drops = Array.from({ length: 95 }, (_, i) => [Math.round((i * 556.2) % 900), Math.round((i * 190.5) % 460), 12 + (i % 5) * 4])
  const tile = drops.map(([x, y, h], i) => <path key={i} d={`M${x} ${y}l${-h * 0.13} ${h}`} />)
  return (
    <g className="m2-rain" stroke="#f3f8f8" strokeWidth="2" strokeLinecap="round" opacity=".62">
      <g>{tile}</g>
      <g transform="translate(60 -460)">{tile}</g>
    </g>
  )
}

export function Scene({ children, align }: { children: ReactNode; align: 'xMid' | 'xMin' }) {
  return (
    <svg className="m2-svg" viewBox="0 0 800 460" preserveAspectRatio={`${align}YMax slice`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="m2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ea3b1" /><stop offset=".7" stopColor="#c1c9c8" /><stop offset="1" stopColor="#ddd3c8" />
        </linearGradient>
        <linearGradient id="m2-river" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#87a7b0" /><stop offset="1" stopColor="#a9c1c4" />
        </linearGradient>
      </defs>
      <rect width="800" height="460" fill="url(#m2-sky)" />
      <g fill="#dfe3e1" opacity=".75">
        <path d="M60 86c-30 0-30-36-2-38 8-34 54-40 66-10 26-12 54 6 48 28 24 2 24 20 0 20ZM520 66c-30 0-30-32-2-34 8-30 54-36 66-8 26-12 54 6 48 24 24 2 24 18 0 18ZM320 48c-22 0-22-24 0-26 8-24 42-26 52-6 20-8 42 6 38 18 18 0 18 14 0 14Z" />
      </g>
      {children}
    </svg>
  )
}

function Tent({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 0)`} stroke={LINE} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M12 222V312M138 222V312" strokeWidth="5" />
      <path d="M8 264H142V312H8Z" fill="#e9dcc9" />
      <path d="M75 158L150 216H0Z" fill="#fbf4e8" />
      <path d="M75 158L62 216H28ZM75 158L88 216H122Z" fill={color} stroke="none" />
      <path d="M75 158L150 216H0Z" fill="none" />
      <path d="M0 216h150v8q-9 14-18.700 0q-9 14-18.800 0q-9 14-18.700 0q-9 14-18.800 0q-9 14-18.700 0q-9 14-18.800 0q-9 14-18.700 0q-9 14-18.800 0Z" fill={color} />
      <circle cx="75" cy="243" r="7" fill="#fbe2ae" className="m2-lamp" />
    </g>
  )
}

export function FestivalScene({ swapped, speaker }: { swapped: boolean; speaker: 'her' | 'me' | null }) {
  return (
    <Scene align="xMid">
      <path d="M315 300V96Q390 62 470 84V300Z" fill="#a5bcc5" stroke={LINE} strokeWidth="2.5" />
      <path d="M340 90V300M365 82V300M390 78V300M415 77V300M440 80V300M315 130Q390 100 470 122M315 170Q390 144 470 164M315 210Q390 190 470 206M315 250Q390 236 470 248" stroke="#dbe7e8" strokeWidth="1.700" fill="none" />
      <path d="M0 300V238q40-34 80-6 50-34 92 2 40-20 70 10H560q40-34 84-6 50-34 92 0 40-20 64 4v58Z" fill="#8fa693" />
      <Tent x={150} color="#cf9d98" /><Tent x={500} color="#d3b181" />
      <Tent x={-10} color="#96b0a0" /><Tent x={660} color="#cf9d98" />
      <path d="M0 306Q400 294 800 306V460H0Z" fill="#b7aea3" />
      <path d="M0 306Q400 294 800 306" stroke="#d8cec0" strokeWidth="5" fill="none" />
      <path d="M0 112Q200 178 400 132T800 112" fill="none" stroke={LINE} strokeWidth="2" />
      <g className="m2-lamp">
        {[[60, 130], [130, 145], [200, 151], [270, 149], [340, 143], [460, 121], [530, 113], [600, 109], [670, 107], [740, 109]].map(([x, y], i) => (
          <g key={x}><circle cx={x} cy={y + 9} r="15" fill="#fbe2ae" opacity=".3" /><circle cx={x} cy={y + 9} r="6.500" fill={i % 2 ? '#f3c2b8' : '#fbe2ae'} /></g>
        ))}
      </g>
      <g fill="#9fb8bf" stroke="#dce7e7" strokeWidth="2">
        <ellipse cx="120" cy="394" rx="80" ry="12" /><ellipse cx="395" cy="428" rx="92" ry="13" /><ellipse cx="670" cy="386" rx="88" ry="12" />
      </g>
      <g className="m2-splash" fill="none" stroke="#f3f8f8" strokeWidth="2">
        <ellipse cx="100" cy="393" rx="16" ry="4" /><ellipse cx="372" cy="427" rx="18" ry="4" /><ellipse cx="430" cy="430" rx="12" ry="3" /><ellipse cx="690" cy="385" rx="18" ry="4" />
      </g>
      <g fill="#6f6660" opacity=".28"><ellipse cx="322" cy="412" rx="50" ry="8" /><ellipse cx="478" cy="412" rx="50" ry="8" /></g>
      <g transform="translate(236 168) scale(.2)"><g className={speaker === 'her' ? 'm2-talk' : ''}><Girl shoes={swapped ? 'slippers' : 'sneakers'} /></g></g>
      <g transform="translate(314 166) scale(.2)"><g className={speaker === 'me' ? 'm2-talk' : ''}><Boy shoes={swapped ? 'bare' : 'slippers'} /></g></g>
      <Rain />
    </Scene>
  )
}
