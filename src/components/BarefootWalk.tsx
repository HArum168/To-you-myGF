// มินิเกมเดินเท้าเปล่าข้ามสะพาน: กระโดดหลบแอ่งน้ำกับก้อนหิน ไม่มีแพ้
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { Boy, Girl, LINE, Rain, Scene } from './RainyArt'

export type WalkResult = { ouch: number; hearts: number }

const LENGTH = 5600
const SPEED = 230
const GROUND = 372
const GRAVITY = 1500
const JUMP = 620
const FRONT = [108, 150] // ช่วงเท้าของตัวละครบนจอ

type Obstacle = { x: number; w: number; kind: 'puddle' | 'stone' }
const obstacles: Obstacle[] = [
  { x: 760, w: 62, kind: 'puddle' }, { x: 1250, w: 40, kind: 'stone' },
  { x: 1700, w: 62, kind: 'puddle' }, { x: 2200, w: 62, kind: 'puddle' },
  { x: 2640, w: 40, kind: 'stone' }, { x: 3120, w: 62, kind: 'puddle' },
  { x: 3560, w: 40, kind: 'stone' }, { x: 4040, w: 62, kind: 'puddle' },
  { x: 4480, w: 40, kind: 'stone' }, { x: 4940, w: 62, kind: 'puddle' },
]
export const hearts = [1010, 1960, 2900, 3810, 4720]

const captions = [
  'เธอใส่รองเท้าแตะที่ใหญ่ไปนิด ส่วนเราเท้าเปล่า',
  'สะพานเปียกทั้งสะพาน แต่ไม่มีใครรีบ',
  'เท้าเย็นจัง แต่ทำไมยิ้มอยู่ก็ไม่รู้',
  'อีกนิดเดียวก็ถึงแล้ว',
]

export default function BarefootWalk({ onFinish, playClick }: {
  onFinish: (result: WalkResult) => void
  playClick: () => void
}) {
  const [started, setStarted] = useState(false)
  const [ouch, setOuch] = useState(0)
  const [got, setGot] = useState<number[]>([])
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const [chapter, setChapter] = useState(0)

  const world = useRef<SVGGElement>(null)
  const far = useRef<SVGGElement>(null)
  const pair = useRef<SVGGElement>(null)
  const shadow = useRef<SVGEllipseElement>(null)
  const bar = useRef<HTMLElement>(null)
  const game = useRef({ dist: 0, h: 0, v: 0, slow: 0, ouch: 0, hit: new Set<number>(), got: new Set<number>(), chapter: 0 })

  // เก็บ callback ล่าสุดไว้ ไม่ให้เกมเริ่มลูปใหม่เมื่อหน้าแม่ render
  const callbacks = useRef({ onFinish, playClick })
  useEffect(() => { callbacks.current = { onFinish, playClick } })

  const jump = useCallback(() => {
    setStarted(true)
    const g = game.current
    if (g.h === 0 && g.v === 0) g.v = JUMP
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (![' ', 'arrowup', 'w', 'ไ'].includes(e.key.toLowerCase())) return
      // ปล่อยให้ปุ่มอื่น เช่น BACK TO MAP ใช้ Space ได้ตามปกติ
      if (e.key === ' ' && e.target instanceof Element && e.target.closest('button:not(.m2-jump)')) return
      e.preventDefault()
      if (!e.repeat) jump()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [jump])

  useEffect(() => {
    if (!started) return
    let frame = 0
    let last = performance.now()

    const tick = (now: number) => {
      const g = game.current
      const dt = Math.min(0.04, Math.max(0, (now - last) / 1000))
      last = now

      g.slow = Math.max(0, g.slow - dt)
      g.dist += SPEED * (g.slow > 0 ? 0.45 : 1) * dt
      if (g.h > 0 || g.v > 0) {
        g.h += g.v * dt
        g.v -= GRAVITY * dt
        if (g.h <= 0) { g.h = 0; g.v = 0 }
      }

      obstacles.forEach((o, i) => {
        const x = o.x - g.dist
        if (g.hit.has(i) || g.h > 14 || x > FRONT[1] || x + o.w < FRONT[0]) return
        g.hit.add(i)
        g.ouch += 1
        g.slow = 0.6
        setOuch(g.ouch)
        setToast({ id: now, text: o.kind === 'puddle' ? 'แฉะ! เย็นเท้า!' : 'โอ๊ย! ก้อนหิน!' })
      })
      hearts.forEach((hx, i) => {
        if (g.got.has(i) || g.h < 45 || Math.abs(hx - g.dist - 120) > 48) return
        g.got.add(i)
        setGot([...g.got])
        setToast({ id: now, text: '♡ +1' })
        callbacks.current.playClick()
      })

      const chapterNow = Math.min(captions.length - 1, Math.floor((g.dist / LENGTH) * captions.length))
      if (chapterNow !== g.chapter) { g.chapter = chapterNow; setChapter(chapterNow) }

      world.current?.setAttribute('transform', `translate(${-g.dist} 0)`)
      far.current?.setAttribute('transform', `translate(${-g.dist * 0.12} 0)`)
      pair.current?.setAttribute('transform', `translate(0 ${-g.h})`)
      shadow.current?.setAttribute('opacity', String(0.32 - g.h / 700))
      if (bar.current) bar.current.style.width = `${Math.min(100, (g.dist / LENGTH) * 100)}%`

      if (g.dist >= LENGTH) {
        callbacks.current.onFinish({ ouch: g.ouch, hearts: g.got.size })
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started])

  return (
    <>
      <div className="m2-meter">
        <span>ระยะทางกลับ</span>
        <div><i ref={bar} /></div>
        <b>♡ {got.length}/{hearts.length}</b>
      </div>

      <div className={`m2-stage m2-run ${started ? 'is-running' : ''}`} onPointerDown={jump}>
        <Scene align="xMin">
          <g ref={far}>
            <path d="M0 290V226q50-34 96-4 50-40 104 0 40-24 80 0V120q50-26 104-8v110q60-34 110 0 56-40 112 2 50-30 100 0 60-36 116 2 50-32 104 0 56-40 112 2 50-30 100 0 60-36 116 2 40-20 80 4 40-20 80 0v60Z" fill="#8ba096" />
            <path d="M280 120q50-26 104-8V290H280Z" fill="#a3b9c1" />
            <path d="M306 108V290M332 104V290M358 106V290M280 160q50-20 104-6M280 200q50-16 104-4M280 240q50-10 104-2" stroke="#d3e0e1" strokeWidth="1.500" fill="none" />
          </g>
          <rect y="286" width="800" height="174" fill="url(#m2-river)" />
          <g className="m2-river" stroke="#dce8e8" strokeWidth="2.500" strokeLinecap="round" opacity=".6">
            <path d="M40 306h60M180 318h40M290 302h70M430 316h56M560 304h44M680 318h70M90 448h60M330 452h70M600 448h60" />
          </g>

          <g ref={world}>
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i} transform={`translate(${560 + i * 900} 0)`} stroke={LINE} strokeWidth="2.500">
                <path d="M0 350V176q0-20 22-20h8" fill="none" strokeWidth="6" strokeLinecap="round" />
                <circle cx="36" cy="164" r="27" fill="#fbe2ae" opacity=".32" stroke="none" />
                <path d="M24 156h24l-5 17H29Z" fill="#fbe2ae" />
              </g>
            ))}
            <path d={`M-300 300H${LENGTH + 1000}`} stroke={LINE} strokeWidth="10" />
            <path d={`M-300 300H${LENGTH + 1000}`} stroke="#d8c3ab" strokeWidth="6" />
            <path d={`M-300 326H${LENGTH + 1000}`} stroke={LINE} strokeWidth="4" />
            <path d={`M-300 332H${LENGTH + 1000}`} stroke="#c9b299" strokeWidth="50" strokeDasharray="7 41" />
            <rect x="-300" y="350" width={LENGTH + 1300} height="58" fill="#c4b09c" />
            <path d={`M-300 351H${LENGTH + 1000}`} stroke="#e6d9c6" strokeWidth="5" />
            <path d={`M-300 379H${LENGTH + 1000}`} stroke="#a9937f" strokeWidth="58" strokeDasharray="2 78" opacity=".55" />
            <rect x="-300" y="408" width={LENGTH + 1300} height="17" fill="#927c6b" />
            {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${100 + i * 480} 425h44v40h-44Z`} fill="#a08a78" />)}

            {obstacles.map((o) => o.kind === 'puddle' ? (
              <g key={o.x}>
                <ellipse cx={o.x + o.w / 2} cy={GROUND + 5} rx={o.w / 2 + 6} ry="10" fill="#7fa8b5" stroke="#e4f0f0" strokeWidth="3" />
                <ellipse cx={o.x + o.w / 2 - 8} cy={GROUND + 3} rx="13" ry="3" fill="#dcecee" />
              </g>
            ) : (
              <g key={o.x} fill="#948982" stroke="#5d504a" strokeWidth="3" strokeLinejoin="round">
                <path d={`M${o.x} ${GROUND + 9}l6-20 15-7 11 11 4 16Z`} />
                <path d={`M${o.x + 24} ${GROUND + 11}l5-12 11 0 6 12Z`} fill="#aba098" />
              </g>
            ))}

            {hearts.map((x, i) => !got.includes(i) && (
              <g key={x} transform={`translate(${x} 158)`}>
                <circle r="25" fill="#fff5ee" opacity=".5" />
                <path d="M0 14C-24-2-16-19-6-17-2-17 0-12 0-10 0-12 2-17 6-17 16-19 24-2 0 14Z" fill="#d98f9b" stroke="#fff8ee" strokeWidth="3" />
              </g>
            ))}

            <g transform={`translate(${LENGTH + 230} 0)`} stroke={LINE} strokeWidth="3">
              <path d="M0 366V262M110 366V262" strokeWidth="8" />
              <rect x="-22" y="206" width="154" height="62" rx="9" fill="#fff8ea" />
              <text x="55" y="246" textAnchor="middle" stroke="none" fill="#6b584c" fontSize="25" fontWeight="700">ถึงแล้ว ♡</text>
            </g>
          </g>

          <ellipse ref={shadow} cx="118" cy="374" rx="56" ry="7" fill="#4f4640" opacity=".32" />
          <g ref={pair}>
            <g className="m2-walkers">
              <g transform="translate(38 214) scale(.13)"><Girl shoes="slippers" /><Boy shoes="bare" /></g>
            </g>
          </g>
          <Rain />
        </Scene>

        {toast && <span key={toast.id} className="m2-toast">{toast.text}</span>}
        {!started && (
          <div className="m2-start">
            <b>พาเธอเดินกลับกัน</b>
            <span>แตะจอ หรือกด Space เพื่อกระโดดหลบแอ่งน้ำกับก้อนหิน</span>
            <em>แตะเพื่อเริ่ม</em>
          </div>
        )}
      </div>

      <div className="m2-run-footer">
        <p aria-live="polite">
          {captions[chapter]}
          <small>เท้าเจ็บไป {ouch} ครั้ง</small>
        </p>
        <button className="explore-action m2-jump" onPointerDown={jump}>
          <ArrowUp size={16} /> กระโดด
        </button>
      </div>
    </>
  )
}
