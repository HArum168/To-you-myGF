// Mission 03: จิ๊กซอว์จากรูปของเราสองคน (ลากวาง หรือแตะชิ้นแล้วแตะช่องก็ได้)
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Heart, Puzzle } from 'lucide-react'
import { MISSION_THREE_KEY, asset } from '../config'
import '../styles/mission-three.css'

type Props = { onBack: () => void; onComplete: () => void; playClick: () => void }

// ===== เปลี่ยนรูปหรือข้อความตรงนี้ได้เลย (รูปควรเป็นสัดส่วน 4:3) =====
const PHOTO = asset('images/puzzle/pieces-of-us.jpg')
const notes = [
  'ค่อย ๆ ต่อไปด้วยกันนะ ไม่ต้องรีบ',
  'เริ่มเห็นอะไรคุ้น ๆ แล้วใช่มั้ย?',
  'อุ๊ย มีคนทำปากจู๋อยู่ในรูปด้วย',
  'อีกนิดเดียว ก็ครบเป็นเราแล้ว',
]
const doneNote = 'ครบแล้ว! ทุกชิ้นกลับมาอยู่ด้วยกัน ♡'

const COLS = 4
const ROWS = 3
const W = 160
const H = 160
const TOTAL = COLS * ROWS
const TRAY_SCALE = 0.78

// จอกว้าง: กองชิ้นส่วนอยู่ข้างกระดาน / จอแคบ: อยู่ใต้กระดาน
const WIDE = { view: [1350, 520], board: [20, 20], tray: [695, 20], trayCols: 4 }
const NARROW = { view: [680, 1025], board: [20, 20], tray: [20, 525], trayCols: 4 }

const colOf = (id: number) => id % COLS
const rowOf = (id: number) => Math.floor(id / COLS)

// เดือยหนึ่งด้าน: sign 0 = ขอบตรง, 1 = ยื่นออก, -1 = เว้าเข้า
function edge(ax: number, ay: number, bx: number, by: number, sign: number) {
  if (!sign) return `L${bx} ${by}`
  const len = Math.hypot(bx - ax, by - ay)
  const ux = (bx - ax) / len
  const uy = (by - ay) / len
  const p = (t: number, n: number) =>
    `${ax + ux * (len / 2 + t) + uy * n * sign} ${ay + uy * (len / 2 + t) - ux * n * sign}`
  return `L${p(-11, 0)}C${p(-6, 4)} ${p(-20, 8)} ${p(-20, 17)}C${p(-20, 34)} ${p(20, 34)} ${p(20, 17)}C${p(20, 8)} ${p(6, 4)} ${p(11, 0)}L${bx} ${by}`
}

// ทิศของเดือยระหว่างสองชิ้น สลับไปมาแต่ตรงกันเสมอ
const joinRight = (c: number, r: number) => (c === COLS - 1 ? 0 : (c + r) % 2 ? 1 : -1)
const joinDown = (c: number, r: number) => (r === ROWS - 1 ? 0 : (c * 2 + r + (c >> 1)) % 2 ? 1 : -1)

const paths = Array.from({ length: TOTAL }, (_, id) => {
  const c = colOf(id)
  const r = rowOf(id)
  return `M0 0${edge(0, 0, W, 0, r ? -joinDown(c, r - 1) : 0)}${edge(W, 0, W, H, joinRight(c, r))}${edge(W, H, 0, H, joinDown(c, r))}${edge(0, H, 0, 0, c ? -joinRight(c - 1, r) : 0)}Z`
})

function shuffled() {
  const order = Array.from({ length: TOTAL }, (_, i) => i)
  for (let i = TOTAL - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

function loadPlaced(): number[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(MISSION_THREE_KEY) ?? '[]')
    return Array.isArray(saved) ? Array.from({ length: TOTAL }, (_, i) => i).filter((i) => saved.includes(i)) : []
  } catch {
    return []
  }
}

function Piece({ id }: { id: number }) {
  return (
    <>
      <g clipPath={`url(#m3-clip-${id})`}>
        <image href={PHOTO} x={-colOf(id) * W} y={-rowOf(id) * H} width={COLS * W} height={ROWS * H} preserveAspectRatio="xMidYMid slice" />
      </g>
      <path d={paths[id]} className="m3-outline" />
    </>
  )
}

type Drag = { id: number; x: number; y: number; grabX: number; grabY: number; startX: number; startY: number; moved: boolean }

export default function MissionThree({ onBack, onComplete, playClick }: Props) {
  const [placed, setPlaced] = useState<number[]>(loadPlaced)
  const [order] = useState(shuffled)
  const [selected, setSelected] = useState<number | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [ghost, setGhost] = useState(true)
  const [message, setMessage] = useState('')
  const [finished, setFinished] = useState(false)
  const [narrow, setNarrow] = useState(() => window.matchMedia('(max-width: 640px)').matches)
  const svg = useRef<SVGSVGElement>(null)

  const layout = narrow ? NARROW : WIDE
  const complete = placed.length === TOTAL

  useEffect(() => {
    const query = window.matchMedia('(max-width: 640px)')
    const onChange = () => { setNarrow(query.matches); setDrag(null) }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(MISSION_THREE_KEY, JSON.stringify(placed))
    } catch { /* เล่นต่อได้แม้บันทึกไม่ได้ */ }
  }, [placed])

  // กันหน้าเว็บเลื่อนตามนิ้วตอนลากชิ้นส่วนบนมือถือ
  useEffect(() => {
    const table = svg.current
    if (!table) return
    const onTouchMove = (e: TouchEvent) => {
      if (e.cancelable && e.target instanceof Element && e.target.closest('.m3-piece')) e.preventDefault()
    }
    table.addEventListener('touchmove', onTouchMove, { passive: false })
    return () => table.removeEventListener('touchmove', onTouchMove)
  }, [])

  function toSvg(clientX: number, clientY: number) {
    const matrix = svg.current?.getScreenCTM()
    if (!matrix) return { x: 0, y: 0 }
    return new DOMPoint(clientX, clientY).matrixTransform(matrix.inverse())
  }

  function trayPosition(id: number) {
    const slot = order.indexOf(id)
    return {
      x: layout.tray[0] + (slot % layout.trayCols) * W + (W * (1 - TRAY_SCALE)) / 2,
      y: layout.tray[1] + Math.floor(slot / layout.trayCols) * H + (H * (1 - TRAY_SCALE)) / 2,
    }
  }

  function place(id: number, slot: number) {
    setSelected(null)
    if (id !== slot) {
      setMessage('ยังไม่ใช่ตรงนี้ ลองอีกทีนะ')
      return
    }
    playClick()
    setMessage('')
    setPlaced((v) => (v.includes(id) ? v : [...v, id]))
  }

  function startDrag(e: ReactPointerEvent, id: number) {
    if (drag || !e.isPrimary || e.button !== 0) return
    const p = toSvg(e.clientX, e.clientY)
    const t = trayPosition(id)
    // จับตรงไหนของชิ้น ก็ให้อยู่ใต้นิ้วตรงนั้น แม้ชิ้นจะขยายขึ้น
    const grabX = (p.x - t.x) / TRAY_SCALE
    const grabY = (p.y - t.y) / TRAY_SCALE
    setDrag({ id, x: p.x - grabX, y: p.y - grabY, grabX, grabY, startX: e.clientX, startY: e.clientY, moved: false })
  }

  function moveDrag(e: ReactPointerEvent) {
    if (!drag || !e.isPrimary) return
    const p = toSvg(e.clientX, e.clientY)
    const moved = drag.moved || Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > 6
    setDrag({ ...drag, x: p.x - drag.grabX, y: p.y - drag.grabY, moved })
  }

  function endDrag(e: ReactPointerEvent) {
    if (!drag || !e.isPrimary) return
    setDrag(null)
    if (!drag.moved) {
      setSelected(selected === drag.id ? null : drag.id)
      setMessage('')
      return
    }
    const p = toSvg(e.clientX, e.clientY)
    const x = p.x - drag.grabX - layout.board[0]
    const y = p.y - drag.grabY - layout.board[1]
    const c = Math.round(x / W)
    const r = Math.round(y / H)
    // ปล่อยนอกกระดาน = เก็บกลับเข้ากอง
    if (c < 0 || c >= COLS || r < 0 || r >= ROWS) { setSelected(null); return }
    place(drag.id, r * COLS + c)
  }

  if (finished) {
    return (
      <section className="mission-one-wrap">
        <div className="mission-one-end">
          <div className="m3-polaroid">
            <img src={PHOTO} alt="รูปของเราสองคนที่ต่อเสร็จแล้ว" />
            <span>us ♡</span>
          </div>
          <p className="mission-one-kicker">MEMORY UNLOCKED · 03</p>
          <h2>All the pieces <em>of us.</em></h2>
          <p>
            รูปอาจจะเบลอไปนิด<br />
            แต่ความรู้สึกตอนนั้นชัดมากเลยนะ
          </p>
          <div className="mission-one-memory-note">
            <Heart size={16} /> ขาดชิ้นไหนไปก็ไม่ใช่เรา
          </div>
          <button
            className="primary-button"
            onClick={() => {
              // จบด่านแล้ว ล้างกระดาน เพื่อให้กลับมาต่อใหม่ได้
              try { localStorage.removeItem(MISSION_THREE_KEY) } catch { /* ignore */ }
              onComplete()
            }}
          >
            SAVE THIS MEMORY <Check size={16} />
          </button>
        </div>
      </section>
    )
  }

  const note = complete ? doneNote : message || notes[Math.floor((placed.length / TOTAL) * notes.length)]
  const dragging = drag?.moved ? drag : null

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <p className="mission-number">MISSION 03 · PUZZLE</p>
        <h2>Pieces <em>of us.</em></h2>
        <p className="body-copy">ลากชิ้นส่วนมาวาง หรือแตะชิ้นแล้วแตะช่องที่ต้องการ</p>
      </div>

      <div className="m3-bar">
        <span><Puzzle size={16} /> {placed.length}/{TOTAL} ชิ้น</span>
        <button onClick={() => setGhost(!ghost)} aria-pressed={ghost}>
          {ghost ? <EyeOff size={16} /> : <Eye size={16} />} {ghost ? 'ซ่อนภาพใบ้' : 'ดูภาพใบ้'}
        </button>
      </div>

      <svg
        ref={svg}
        className={`m3-table ${complete ? 'is-complete' : ''}`}
        viewBox={`0 0 ${layout.view[0]} ${layout.view[1]}`}
        role="group"
        aria-label="กระดานจิ๊กซอว์"
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={() => setDrag(null)}
      >
        <defs>
          {paths.map((d, id) => <clipPath key={id} id={`m3-clip-${id}`}><path d={d} /></clipPath>)}
        </defs>

        <g transform={`translate(${layout.board[0]} ${layout.board[1]})`}>
          <rect x="-9" y="-9" width={COLS * W + 18} height={ROWS * H + 18} rx="8" className="m3-board" />
          {ghost && <image href={PHOTO} width={COLS * W} height={ROWS * H} opacity=".2" preserveAspectRatio="xMidYMid slice" />}
          {paths.map((d, slot) => {
            if (placed.includes(slot)) return null
            const pick = () => { if (selected !== null) place(selected, slot) }
            return (
              <path
                key={slot}
                d={d}
                transform={`translate(${colOf(slot) * W} ${rowOf(slot) * H})`}
                className={`m3-slot ${selected !== null ? 'is-open' : ''}`}
                role="button"
                tabIndex={selected !== null ? 0 : -1}
                aria-label={`ช่องแถว ${rowOf(slot) + 1} คอลัมน์ ${colOf(slot) + 1}`}
                onClick={pick}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick() } }}
              />
            )
          })}
          {placed.map((id) => (
            <g key={id} transform={`translate(${colOf(id) * W} ${rowOf(id) * H})`}>
              <g className="m3-placed"><Piece id={id} /></g>
            </g>
          ))}
        </g>

        {complete ? (
          <text
            className="m3-done"
            x={layout.tray[0] + (layout.trayCols * W) / 2}
            y={layout.tray[1] + (TOTAL / layout.trayCols) * H / 2}
            textAnchor="middle"
          >♡</text>
        ) : order.filter((id) => !placed.includes(id)).map((id) => {
          const t = trayPosition(id)
          return (
            <g
              key={id}
              transform={`translate(${t.x} ${t.y}) scale(${TRAY_SCALE})`}
              className={`m3-piece ${selected === id ? 'is-selected' : ''}`}
              opacity={dragging?.id === id ? 0 : 1}
              role="button"
              tabIndex={0}
              aria-label={`ชิ้นส่วนที่ ${order.indexOf(id) + 1}`}
              aria-pressed={selected === id}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId)
                startDrag(e, id)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(selected === id ? null : id) }
              }}
            >
              <Piece id={id} />
            </g>
          )
        })}

        {/* ชิ้นที่กำลังลาก วาดไว้บนสุดเสมอ */}
        {dragging && (
          <g className="m3-dragging" transform={`translate(${dragging.x} ${dragging.y})`}><Piece id={dragging.id} /></g>
        )}
      </svg>

      <p className="m3-note" aria-live="polite">{note}</p>
      {complete && (
        <button className="primary-button" onClick={() => { playClick(); setFinished(true) }}>
          OPEN THIS MEMORY <ArrowRight size={16} />
        </button>
      )}
    </section>
  )
}
