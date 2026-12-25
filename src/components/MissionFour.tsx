// Mission 04: ห้องปริศนา สำรวจห้อง แก้ 3 ปริศนา แล้วได้รหัสเปิดประตู Mission 05
import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeft, Check, KeyRound, Lightbulb } from 'lucide-react'
import { MISSION_FIVE_CODE, MISSION_FOUR_KEY } from '../config'
import '../styles/mission-two.css'
import '../styles/mission-four.css'

type Props = { onBack: () => void; onComplete: () => void; playClick: () => void }
type PuzzleId = 'quilt' | 'boxes' | 'clock'
type Spot = PuzzleId | 'cushion' | 'door' | null

// ลำดับปริศนา = ลำดับตัวเลขในรหัส
const PUZZLES: PuzzleId[] = ['quilt', 'boxes', 'clock']
const digits = MISSION_FIVE_CODE.split('')
const LINE = '#7b6a5d'

const hints: Record<PuzzleId, string> = {
  quilt: 'ดูทีละแถว: ทุกแถวมีรูปครบ 3 แบบ และจำนวน 1, 2, 3 ไม่ซ้ำกัน',
  boxes: 'ลองสมมติว่ากุญแจอยู่ในกล่องหนึ่ง แล้วนับว่ามีป้ายพูดจริงกี่ใบ ต้องได้ใบเดียวเท่านั้น',
  clock: 'วันเก่าจบและวันใหม่เริ่มตอนเที่ยงคืน เข็มทั้งสองจะชี้ขึ้นบนสุด',
}

const quilt = ['♡', '☆☆', '☾☾☾', '☆☆☆', '☾', '♡♡', '☾☾', '♡♡♡', '?']
const quiltOptions = ['♡', '☆', '☾☾☾', '☆☆☆']

const boxes = [
  { id: 'pink', name: 'กล่องชมพู', label: 'กุญแจอยู่ในกล่องนี้', color: '#d9a7a0' },
  { id: 'green', name: 'กล่องเขียว', label: 'กุญแจไม่ได้อยู่ในกล่องนี้', color: '#a9bd9b' },
  { id: 'blue', name: 'กล่องฟ้า', label: 'กุญแจไม่ได้อยู่ในกล่องชมพู', color: '#9fbdc6' },
]

function loadSolved(): PuzzleId[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(MISSION_FOUR_KEY) ?? '[]')
    return Array.isArray(saved) ? PUZZLES.filter((id) => saved.includes(id)) : []
  } catch {
    return []
  }
}

function Hotspot({ label, active, onOpen, children }: { label: string; active: boolean; onOpen: () => void; children: ReactNode }) {
  return (
    <g
      className={`m4-spot ${active ? 'is-active' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={label}
      onClick={onOpen}
      onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpen() } }}
    >
      {children}
    </g>
  )
}

export default function MissionFour({ onBack, onComplete, playClick }: Props) {
  const [solved, setSolved] = useState<PuzzleId[]>(loadSolved)
  const [spot, setSpot] = useState<Spot>(null)
  const [noteFound, setNoteFound] = useState(false)
  const [time, setTime] = useState({ h: 9, m: 45 })
  const [message, setMessage] = useState('')
  const [hint, setHint] = useState(false)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(MISSION_FOUR_KEY, JSON.stringify(solved)) } catch { /* เล่นต่อได้แม้บันทึกไม่ได้ */ }
  }, [solved])

  const allSolved = solved.length === PUZZLES.length
  const isSolved = (id: PuzzleId) => solved.includes(id)
  // แก้แล้วให้เข็มค้างที่เที่ยงคืน แม้ Refresh กลับมา
  const shown = isSolved('clock') ? { h: 0, m: 0 } : time

  function open(next: Spot) {
    playClick()
    setSpot(next)
    setMessage('')
    setHint(false)
    if (next === 'cushion') setNoteFound(true)
    if (next === 'door' && allSolved) setFinished(true)
  }

  function solve(id: PuzzleId) {
    playClick()
    setMessage('')
    setSolved((v) => (v.includes(id) ? v : [...v, id]))
  }

  function turn(dh: number, dm: number) {
    playClick()
    const next = { h: (time.h + dh) % 12, m: (time.m + dm) % 60 }
    setTime(next)
    if (noteFound && next.h === 0 && next.m === 0) solve('clock')
  }

  if (finished) {
    return (
      <section className="mission-one-wrap">
        <div className="mission-one-end">
          <span className="mission-one-end-icon"><KeyRound size={28} /></span>
          <p className="mission-one-kicker">MEMORY UNLOCKED · 04</p>
          <h2>A little <em>complicated.</em></h2>
          <p>
            บางเรื่องก็ซับซ้อนไปหน่อย<br />
            แต่ถ้าค่อย ๆ มองไปด้วยกัน ก็เจอคำตอบจนได้
          </p>
          <div className="m4-code" aria-label={`รหัสคือ ${MISSION_FIVE_CODE}`}>
            {digits.map((d, i) => <b key={i}>{d}</b>)}
          </div>
          <div className="mission-one-memory-note">จำเลขนี้ไว้นะ ประตูบานต่อไปต้องใช้ ♡</div>
          <button
            className="primary-button"
            onClick={() => {
              try { localStorage.removeItem(MISSION_FOUR_KEY) } catch { /* ignore */ }
              onComplete()
            }}
          >
            SAVE THIS MEMORY <Check size={16} />
          </button>
        </div>
      </section>
    )
  }

  function panel() {
    if (spot === null) {
      return <p>{allSolved ? 'ได้เลขครบแล้ว ลองไปที่ประตูดูสิ' : 'ประตูล็อกอยู่ ลองแตะของในห้องเพื่อหาเลข 3 ตัว'}</p>
    }
    if (spot === 'door') return <p>ประตูล็อกอยู่ ต้องหาเลขให้ครบ 3 ตัวก่อน ตอนนี้ได้ {solved.length} ตัว</p>
    if (spot === 'cushion') {
      return <p>มีกระดาษโน้ตซ่อนอยู่ใต้หมอน!<br /><q>หมุนนาฬิกาไปตอนที่วันเก่าจบ และวันใหม่ของเราเริ่มพอดี</q></p>
    }
    if (isSolved(spot)) {
      const i = PUZZLES.indexOf(spot)
      return <p>ไขได้แล้ว! เลขตัวที่ {i + 1} คือ <strong className="m4-digit">{digits[i]}</strong></p>
    }
    if (spot === 'quilt') {
      return (
        <>
          <p>ผ้าผืนนี้ยังปักไม่เสร็จ ช่องสุดท้ายควรเป็นอะไร?</p>
          <div className="m4-quilt" aria-label="ลายผ้า 3 คูณ 3 ช่องสุดท้ายว่าง">
            {quilt.map((cell, i) => <span key={i} className={cell === '?' ? 'is-missing' : ''}>{cell}</span>)}
          </div>
          <div className="m2-choices">
            {quiltOptions.map((o) => (
              <button key={o} onClick={() => (o === '☆' ? solve('quilt') : setMessage('ลายยังไม่เข้ากัน ลองดูใหม่อีกที'))}>{o}</button>
            ))}
          </div>
        </>
      )
    }
    if (spot === 'boxes') {
      return (
        <>
          <p>กุญแจอยู่ในกล่องเดียว และ<strong>มีป้ายที่พูดจริงแค่ใบเดียว</strong> จะเปิดกล่องไหน?</p>
          <div className="m4-boxes">
            {boxes.map((b) => (
              <button key={b.id} style={{ borderColor: b.color }} onClick={() => (b.id === 'green' ? solve('boxes') : setMessage('กล่องว่างเปล่า ลองคิดอีกทีนะ'))}>
                <b>{b.name}</b><span>{b.label}</span>
              </button>
            ))}
          </div>
        </>
      )
    }
    return (
      <>
        <p>
          {noteFound
            ? <q>หมุนนาฬิกาไปตอนที่วันเก่าจบ และวันใหม่ของเราเริ่มพอดี</q>
            : 'นาฬิกาหยุดเดิน ต้องตั้งเวลาให้ถูก แต่เวลาไหนล่ะ? น่าจะมีใครซ่อนโน้ตไว้ในห้องนี้'}
        </p>
        {noteFound && (
          <>
            <strong className="m4-time">{time.h === 0 ? 12 : time.h}:{String(time.m).padStart(2, '0')}</strong>
            <div className="m2-choices">
              <button onClick={() => turn(1, 0)}>หมุนเข็มสั้น</button>
              <button onClick={() => turn(0, 5)}>หมุนเข็มยาว</button>
            </div>
          </>
        )}
      </>
    )
  }

  const hintable = spot && spot !== 'door' && spot !== 'cushion' && !isSolved(spot) && (spot !== 'clock' || noteFound) ? spot : null

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <p className="mission-number">MISSION 04 · ESCAPE ROOM</p>
        <h2>A little <em>complicated.</em></h2>
        <p className="body-copy">สำรวจห้อง หาเลข 3 ตัว แล้วเปิดประตูออกไป</p>
      </div>

      <div className="m4-code is-small" aria-label={`ได้เลขแล้ว ${solved.length} จาก 3 ตัว`}>
        {PUZZLES.map((id, i) => <b key={id} className={isSolved(id) ? '' : 'is-empty'}>{isSolved(id) ? digits[i] : '?'}</b>)}
      </div>

      <div className="m2-stage m4-stage">
        <svg viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice" role="group" aria-label="ห้องปริศนา">
          <rect width="800" height="330" fill="#e9d9c8" />
          <path d="M40 0V330M120 0V330M200 0V330M280 0V330M360 0V330M440 0V330M520 0V330M600 0V330M680 0V330M760 0V330" stroke="#e0cdb9" strokeWidth="14" />
          <rect y="322" width="800" height="138" fill="#c8a98d" />
          <path d="M0 324H800" stroke="#fbf4e8" strokeWidth="12" />
          <path d="M0 365H800M0 410H800M150 330V365M420 330V365M650 330V365M270 365V410M560 365V410M120 410V460M460 410V460" stroke="#b5947a" strokeWidth="2.500" />
          <ellipse cx="400" cy="408" rx="225" ry="36" fill="#dba9a2" /><ellipse cx="400" cy="408" rx="196" ry="28" fill="none" stroke="#f3dcd3" strokeWidth="4" strokeDasharray="10 8" />

          {/* ของตกแต่ง */}
          <g stroke={LINE} strokeWidth="3" strokeLinejoin="round">
            <path d="M28 90h100v130H28Z" fill="#b9d3d8" /><path d="M78 90V220M28 155H128" />
            <path d="M16 78h124v14H16Z" fill="#b98f77" />
            <path d="M716 372V200" strokeWidth="7" /><path d="M684 204l14-54h36l14 54Z" fill="#fbe2ae" /><path d="M692 374h48" strokeWidth="9" strokeLinecap="round" />
            <path d="M60 330v-28h44v28Z" fill="#c28a78" /><path d="M82 302q-34-14-26-44 26 6 26 44 0-46 28-52 4 36-28 52" fill="#9db892" />
          </g>

          <Hotspot label="ผ้าปักบนผนัง" active={spot === 'quilt'} onOpen={() => open('quilt')}>
            <path d="M180 74H304" stroke={LINE} strokeWidth="7" strokeLinecap="round" />
            <rect x="188" y="78" width="108" height="112" fill="#fbf4e8" stroke={LINE} strokeWidth="3" className="m4-edge" />
            {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={194 + c * 33} y={84 + r * 34} width="30" height="31" rx="3" fill={r + c === 4 && !isSolved('quilt') ? '#fff' : ['#e6bcb4', '#f0d9a8', '#b4cbbd'][(r + c) % 3]} strokeDasharray={r + c === 4 ? '4 3' : undefined} stroke={r + c === 4 ? LINE : 'none'} />
            )))}
          </Hotspot>

          <Hotspot label="นาฬิกาบนผนัง" active={spot === 'clock'} onOpen={() => open('clock')}>
            <circle cx="400" cy="112" r="50" fill="#b98f77" stroke={LINE} strokeWidth="3" className="m4-edge" />
            <circle cx="400" cy="112" r="39" fill="#fffaf0" stroke={LINE} strokeWidth="2" />
            {Array.from({ length: 12 }, (_, i) => <path key={i} d="M400 78v6" stroke={LINE} strokeWidth="3" transform={`rotate(${i * 30} 400 112)`} />)}
            <path d="M400 112V92" stroke={LINE} strokeWidth="6" strokeLinecap="round" transform={`rotate(${shown.h * 30 + shown.m / 2} 400 112)`} />
            <path d="M400 112V82" stroke="#b06f68" strokeWidth="4" strokeLinecap="round" transform={`rotate(${shown.m * 6} 400 112)`} />
            <circle cx="400" cy="112" r="4" fill={LINE} />
          </Hotspot>

          <Hotspot label="ประตู" active={spot === 'door'} onOpen={() => open('door')}>
            <rect x="500" y="92" width="126" height="234" rx="6" fill="#fbf4e8" stroke={LINE} strokeWidth="3" className="m4-edge" />
            <rect x="512" y="104" width="102" height="222" fill="#a97b68" stroke={LINE} strokeWidth="3" />
            <path d="M526 120h74v78h-74ZM526 214h74v94h-74Z" fill="#b98b77" stroke="#8d6353" strokeWidth="2.500" />
            <text x="563" y="170" textAnchor="middle" fontSize="34" fill="#f3dcd3">♡</text>
            <circle cx="600" cy="208" r="7" fill={allSolved ? '#f5d58b' : '#d9c6a8'} stroke={LINE} strokeWidth="2.500" />
          </Hotspot>

          <Hotspot label="หมอนบนเก้าอี้" active={spot === 'cushion'} onOpen={() => open('cushion')}>
            <g stroke={LINE} strokeWidth="3" strokeLinejoin="round">
              <path d="M186 374v18M296 374v18" strokeWidth="8" strokeLinecap="round" />
              <path d="M184 330v-72q0-22 24-22h66q24 0 24 22v72Z" fill="#9db4a2" className="m4-edge" />
              <path d="M170 306q0-14 14-14t14 14v26h86v-26q0-14 14-14t14 14v70H170Z" fill="#b0c5b3" />
              {(noteFound || isSolved('clock')) && <path d="M226 332l42-6 4 20-42 6Z" fill="#fffaf0" />}
              <path d={noteFound || isSolved('clock') ? 'M208 270q32-14 62-2 6 24-2 46-30 10-60 0-6-22 0-44Z' : 'M210 286q32-12 62 0 6 24 0 46-30 10-62 0-6-22 0-46Z'} fill="#e3b1a8" />
            </g>
          </Hotspot>

          <Hotspot label="กล่องสามใบบนโต๊ะ" active={spot === 'boxes'} onOpen={() => open('boxes')}>
            <g stroke={LINE} strokeWidth="3" strokeLinejoin="round">
              <path d="M344 290v88M470 290v88" strokeWidth="8" strokeLinecap="round" />
              <rect x="328" y="276" width="158" height="16" rx="4" fill="#b98f77" className="m4-edge" />
              {boxes.map((b, i) => (
                <g key={b.id} transform={`translate(${338 + i * 47} 0)`}>
                  <rect y="238" width="42" height="38" fill={b.color} /><rect x="-3" y="228" width="48" height="13" rx="3" fill={b.color} />
                  <path d="M21 228v48" stroke="#fffaf0" strokeWidth="5" />
                </g>
              ))}
            </g>
          </Hotspot>
        </svg>
      </div>

      <div className="m2-dialogue m4-panel">
        <div aria-live="polite" className="m4-body">{panel()}</div>
        {message && <p className="m4-message" role="status">{message}</p>}
        {hintable && (hint
          ? <p className="m4-hint">{hints[hintable]}</p>
          : <button className="m4-hint-button" onClick={() => setHint(true)}><Lightbulb size={16} /> ขอคำใบ้</button>)}
      </div>
    </section>
  )
}
