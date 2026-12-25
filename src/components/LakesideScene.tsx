// ฉากสวนริมสระ BU ของ Mission 01 (ทิวทัศน์เท่านั้น ไม่มีตัวละครหรือปุ่ม)
// ของสำคัญอยู่ช่วง x 320-1280 เพราะบนมือถือภาพจะถูกตัดซ้ายขวา

const LINE = '#84705f'

function Tree({ x, y, size = 1, tone = 0 }: { x: number; y: number; size?: number; tone?: number }) {
  const [dark, mid, light] = tone
    ? ['#92ac86', '#a9c099', '#c0d2ab']
    : ['#86a37f', '#9db892', '#b8cda6']
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <ellipse cx="0" cy="2" rx="62" ry="10" fill="#6f8a63" opacity=".28" />
      <path d="M-11 0C-7-40-9-70-13-112h26C9-70 8-40 13 0Z" fill="#a98a70" stroke={LINE} strokeWidth="3" />
      <path d="M0-70l26-34" stroke={LINE} strokeWidth="6" strokeLinecap="round" />
      <g className="lake-sway">
        <path d="M-78-112c-34-8-36-52-6-64-10-38 26-62 54-46 14-34 66-32 76 2 34-8 60 26 42 54 26 20 12 58-22 58-20 20-52 20-70 4-24 16-58 12-74-8Z" fill={mid} stroke={LINE} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M-78-114c22 8 48 4 62-10 20 14 52 14 72-4 14 4 26 2 36-6-6 16-18 22-26 22-20 18-52 18-70 4-24 16-58 12-74-6Z" fill={dark} opacity=".75" />
        <path d="M-52-182c4-22 24-30 40-22M10-206c14-14 34-8 38 8M-20-152c10-10 26-8 32 2" fill="none" stroke={light} strokeWidth="13" strokeLinecap="round" />
      </g>
    </g>
  )
}

function Flower({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="lake-flower">
        <path d="M0 0v-22M0-6c-8-2-11-7-11-11M0-9c7-1 10-6 10-9" stroke="#7f9a70" strokeWidth="3" fill="none" strokeLinecap="round" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx="0" cy="-7" r="5.5" fill={color} transform={`translate(0 -28) rotate(${a})`} />
        ))}
        <circle cx="0" cy="-28" r="4" fill="#f7e3a6" />
      </g>
    </g>
  )
}

const tufts = [
  [110, 720], [250, 830], [330, 660], [420, 880], [205, 625], [1130, 640],
  [1220, 850], [1340, 700], [1470, 800], [1380, 610], [1090, 800], [70, 870],
]
const flowers: [number, number, string][] = [
  [180, 780, '#e0a6ab'], [215, 800, '#fff4e6'], [150, 812, '#e9c78d'], [385, 760, '#fff4e6'],
  [350, 850, '#e0a6ab'], [1265, 755, '#e0a6ab'], [1300, 775, '#e9c78d'], [1240, 790, '#fff4e6'],
  [1440, 880, '#e0a6ab'], [1180, 900, '#fff4e6'], [1500, 690, '#e9c78d'], [80, 680, '#e0a6ab'],
]

export default function LakesideScene() {
  return (
    <svg className="lakeside-scene" viewBox="0 0 1600 924" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="lakeSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcd9e2" /><stop offset=".7" stopColor="#e6ecdf" /><stop offset="1" stopColor="#f6ead6" />
        </linearGradient>
        <linearGradient id="lakeGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d7eaec" /><stop offset=".5" stopColor="#a5c8cf" /><stop offset="1" stopColor="#8bb2bd" />
        </linearGradient>
        <linearGradient id="lakeWater" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fc6cd" /><stop offset="1" stopColor="#c3dfdf" />
        </linearGradient>
        <linearGradient id="lakeGrass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6d6a9" /><stop offset="1" stopColor="#a9c190" />
        </linearGradient>
        <clipPath id="towerClip"><path d="M560 402V128Q730 62 910 104V402Z" /></clipPath>
        <clipPath id="pondClip"><path d="M0 428Q800 414 1600 428V552Q1250 520 900 540T330 545T0 530Z" /></clipPath>
      </defs>

      {/* 1. Background */}
      <g>
        <rect width="1600" height="440" fill="url(#lakeSky)" />
        <g className="lake-sun"><circle cx="1015" cy="112" r="74" fill="#fff3d2" opacity=".55" /><circle cx="1015" cy="112" r="46" fill="#fbe2ae" /></g>
        <g className="lake-cloud" fill="#fffaf0">
          <path d="M335 140c-34 0-34-42-2-44 6-36 56-40 68-10 26-14 56 4 50 28 26 2 26 26 2 26Z" />
        </g>
        <g className="lake-cloud lake-cloud-late" fill="#fffaf0" opacity=".9">
          <path d="M1240 232c-26 0-26-32-2-34 6-26 42-30 52-8 20-10 44 4 40 22 20 2 20 20 0 20Z" />
          <path d="M70 250c-26 0-26-32-2-34 6-26 42-30 52-8 20-10 44 4 40 22 20 2 20 20 0 20Z" />
        </g>
        <path d="M0 410V338q40-40 84-12 40-42 92-8 48-34 92 4 50-26 84 14 60-30 110 4H960q50-34 96-2 40-36 92-4 52-40 98 2 48-32 96 4 44-38 92-4 50-34 84 2 44-22 82 8v64Z" fill="#b4c9ab" />

        {/* อาคารกระจกสูง */}
        <path d="M560 402V128Q730 62 910 104V402Z" fill="url(#lakeGlass)" />
        <g clipPath="url(#towerClip)">
          <g stroke="#eef6f3" strokeWidth="2.5" opacity=".75" fill="none">
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${590 + i * 29} 60V402`} />)}
            {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M560 ${156 + i * 25}Q730 ${100 + i * 28} 910 ${134 + i * 26}`} />)}
          </g>
          <path d="M640 60L590 402h70L740 60ZM800 60l-44 342h26L836 60Z" fill="#fff" opacity=".2" />
          <path d="M700 60L620 402M840 60l40 342" stroke="#fffaf0" strokeWidth="7" opacity=".85" />
        </g>
        <path d="M560 402V128Q730 62 910 104V402Z" fill="none" stroke={LINE} strokeWidth="4" strokeLinejoin="round" />

        {/* อาคารทรงเพชร */}
        <g stroke={LINE} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M335 300L470 216L640 322L560 404H410Z" fill="#fbf6ec" />
          <path d="M470 216L425 404H560Z" fill="url(#lakeGlass)" />
          <path d="M335 300L470 216L425 404Z" fill="#eee5d8" />
        </g>
        <path d="M505 262l78 48M525 300l56 28M540 340l40 14" stroke="#8fb2ba" strokeWidth="8" strokeLinecap="round" />
        <path d="M455 280l28 0M446 316l54 0M437 352l84 0M470 216l-6 188" stroke="#eef6f3" strokeWidth="2.5" />

        <path d="M0 398Q400 380 800 394T1600 392V446H0Z" fill="#bfd1a2" />
        <Tree x={960} y={410} size={.5} tone={1} />
        <Tree x={300} y={412} size={.58} />
        <Tree x={215} y={414} size={.46} tone={1} />
        <Tree x={1330} y={412} size={.6} tone={1} />
        <Tree x={1420} y={414} size={.48} />
      </g>

      {/* 2. Midground */}
      <g>
        <path d="M0 428Q800 414 1600 428V570H0Z" fill="url(#lakeWater)" />
        <g clipPath="url(#pondClip)">
          <path d="M575 420h330l-24 92H604Z" fill="#80aab6" opacity=".28" />
          <path d="M1010 430h250l-30 62h-190Z" fill="#a9705c" opacity=".2" />
          <g className="lake-ripple" stroke="#f6fbf6" strokeWidth="4" strokeLinecap="round" opacity=".75" fill="none">
            <path d="M120 462h90M250 490h50M640 458h70M700 500h110M930 474h50M960 510h80M1180 500h110M1340 464h90M1440 506h70M60 512h60" />
          </g>
        </g>
        <path d="M0 428Q800 414 1600 428" fill="none" stroke="#f3e8d3" strokeWidth="7" />

        {/* ศาลาไทย */}
        <g stroke={LINE} strokeWidth="3.5" strokeLinejoin="round">
          <path d="M1010 420h250l10 18H1000Z" fill="#e9d8bf" />
          <path d="M1040 438v18M1130 438v18M1230 438v18" strokeWidth="8" />
          {[1036, 1096, 1164, 1224].map((x) => <rect key={x} x={x} y="334" width="12" height="86" fill="#c39a7c" />)}
          <path d="M1042 394h200v10H1042ZM1052 404v16M1072 404v16M1206 404v16M1224 404v16" fill="#d9b797" />
          <path d="M984 344Q1042 326 1064 282h144q22 44 80 62Z" fill="#bd7d67" />
          <path d="M1036 294Q1080 274 1100 226h72q20 48 64 68Z" fill="#cc8e74" />
          <path d="M1100 288Q1124 262 1136 222Q1148 262 1172 288Z" fill="#f0d49a" />
          <path d="M1136 224V188" strokeWidth="6" strokeLinecap="round" />
          <path d="M984 344q-12-2-16-14M1288 344q12-2 16-14M1036 294q-10-2-14-12M1236 294q10-2 14-12" fill="none" strokeWidth="6" strokeLinecap="round" />
        </g>
        <path d="M1020 336h232M1076 306h120M1072 320h128" stroke="#e5b293" strokeWidth="3" opacity=".7" />

        {/* เรือเล็ก */}
        <g className="lake-boat">
          <ellipse cx="850" cy="497" rx="84" ry="8" fill="#6d98a3" opacity=".35" />
          <path d="M768 462q82 22 164-2q-12 38-34 38h-92q-26 0-38-36Z" fill="#c99b78" stroke={LINE} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M780 477q70 14 142-1" stroke="#f6ead6" strokeWidth="6" fill="none" />
          <path d="M822 470v-9h56v9" fill="#e7c9a8" stroke={LINE} strokeWidth="3" />
          <path d="M884 452l52 38" stroke={LINE} strokeWidth="5" strokeLinecap="round" />
        </g>
      </g>

      {/* 3. Foreground */}
      <g>
        <path d="M0 530Q190 520 330 545T900 540T1600 552V924H0Z" fill="url(#lakeGrass)" />
        <path d="M0 530Q190 520 330 545T900 540T1600 552" fill="none" stroke="#f3e8d3" strokeWidth="11" />
        <path d="M0 538Q190 528 330 553T900 548T1600 560" fill="none" stroke="#93ab7d" strokeWidth="4" />
        {/* ทางเดิน */}
        <path d="M0 640Q380 588 800 606T1600 636V706Q1290 668 1000 672Q1010 800 1110 924H490Q600 800 610 670Q300 664 0 714Z" fill="#eee0c6" stroke="#c9b697" strokeWidth="5" strokeLinejoin="round" />
        <path d="M120 662l70-7M330 640l64-3M520 630l60 0M1010 634l70 4M1230 650l64 7M1420 668l60 7M720 700l54 0M846 736l64 0M690 790l66 0M850 836l74 0M650 880l80 0" stroke="#d8c6a8" strokeWidth="5" strokeLinecap="round" />

        {/* ป้าย WELCOME TO BU */}
        <g>
          <ellipse cx="500" cy="578" rx="132" ry="11" fill="#6f8a63" opacity=".3" />
          <path d="M410 520v56M590 520v56" stroke={LINE} strokeWidth="13" strokeLinecap="round" />
          <rect x="378" y="458" width="244" height="86" rx="13" fill="#fff8ea" stroke={LINE} strokeWidth="4" />
          <rect x="388" y="468" width="224" height="66" rx="8" fill="none" stroke="#d9a7a0" strokeWidth="2.5" />
          <text x="500" y="492" textAnchor="middle" fontFamily="'DM Mono', monospace" fontSize="19" letterSpacing="3" fill="#a77e78">WELCOME TO</text>
          <text x="500" y="526" textAnchor="middle" fontFamily="'Playfair Display', serif" fontSize="35" fontWeight="700" letterSpacing="4" fill="#6b584c">BU</text>
        </g>

        <Tree x={90} y={612} size={1.25} />
        <Tree x={1515} y={618} size={1.3} tone={1} />
        {tufts.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}q-4-14-12-18M${x} ${y}v-24M${x} ${y}q4-14 12-18`} fill="none" stroke="#8ca878" strokeWidth="4" strokeLinecap="round" />)}
        {flowers.map(([x, y, color]) => <Flower key={`${x}-${y}`} x={x} y={y} color={color} />)}
      </g>
    </svg>
  )
}
