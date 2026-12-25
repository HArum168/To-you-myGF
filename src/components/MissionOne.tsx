
import { useCallback, useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  ArrowRight,
  MessageCircle,
  MapPin,
  Heart,
  Sparkles,
  Check,
} from 'lucide-react'
import LakesideScene from './LakesideScene'
import { MISSION_ONE_KEY, asset } from '../config'

type Props = {
  onBack: () => void
  onComplete: () => void
  playClick: () => void
}

type Clue = {
  id: string
  title: string
  short: string
  detail: string
  x: number
  y: number
  icon: 'message' | 'place' | 'heart'
}

const clues: Clue[] = [
  {
    id: 'message',
    title: 'A little message',
    short: 'ข้อความก่อนออกเดินทาง',
    detail:
      'ก่อนจะได้เจอกันจริง ๆ เรารู้จักกันผ่านหน้าจอมาก่อน ข้อความเล็ก ๆ นี้จึงเป็นจุดเริ่มต้นของการเดินทาง',
    x: 20,
    y: 74,
    icon: 'message',
  },
  {
    id: 'meeting',
    title: 'The meeting place',
    short: 'วันที่เราได้พบกัน',
    detail:
      'วันนั้นคนสองคนที่เคยรู้จักกันผ่านออนไลน์ ได้มาเจอกันต่อหน้าเป็นครั้งแรก',
    x: 50,
    y: 65,
    icon: 'place',
  },
  {
    id: 'next-day',
    title: 'One more memory',
    short: 'วันถัดมา',
    detail:
      'เรื่องราวยังไม่จบแค่วันแรก วันถัดมายังมีนัดไปกินหม่าล่าด้วยกันอีกหนึ่งความทรงจำ',
    x: 80,
    y: 74,
    icon: 'heart',
  },
]

// พื้นที่ที่เดินได้: สนามหญ้าและทางเดิน (ไม่ให้ลงสระหรือขึ้นฟ้า)
const WALK_AREA = { minX: 6, maxX: 94, minY: 50, maxY: 87 }

// ความทรงจำที่เก็บไว้ระหว่างเล่น เพื่อให้ Refresh หรือออกจากด่านแล้วไม่หาย
function loadFound(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(MISSION_ONE_KEY) ?? '[]')
    return Array.isArray(saved)
      ? clues.map((c) => c.id).filter((id) => saved.includes(id))
      : []
  } catch {
    return []
  }
}

function ClueIcon({ type }: { type: Clue['icon'] }) {
  if (type === 'message') return <MessageCircle size={20} />
  if (type === 'place') return <MapPin size={20} />
  return <Heart size={20} />
}

export default function MissionOne({
  onBack,
  onComplete,
  playClick,
}: Props) {
  const [player, setPlayer] = useState({ x: 50, y: 86 })
  const [isMoving, setIsMoving] = useState(false) 
  const [collectEffect, setCollectEffect] = useState(false)
  const [found, setFound] = useState<string[]>(loadFound)
  const [active, setActive] = useState<Clue | null>(null)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(MISSION_ONE_KEY, JSON.stringify(found))
    } catch { /* เล่นต่อได้แม้บันทึกไม่ได้ */ }
  }, [found])

const move = useCallback((dx: number, dy: number) => {
  setIsMoving(true)

  setPlayer((p) => ({
    x: Math.max(WALK_AREA.minX, Math.min(WALK_AREA.maxX, p.x + dx)),
    y: Math.max(WALK_AREA.minY, Math.min(WALK_AREA.maxY, p.y + dy)),
  }))

  window.setTimeout(() => {
    setIsMoving(false)
  }, 160)
}, [])

  const nearby = clues.find(
    (c) =>
      !found.includes(c.id) &&
      Math.hypot(player.x - c.x, player.y - c.y) < 19,
  )

  const interact = useCallback(() => {
    if (nearby) {
      playClick()
      setActive(nearby)
    }
  }, [nearby, playClick])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (active || finished) return

      const k = e.key.toLowerCase()

      if (['arrowup', 'w'].includes(k)) {
        e.preventDefault()
        move(0, -4)
      }
      if (['arrowdown', 's'].includes(k)) {
        e.preventDefault()
        move(0, 4)
      }
      if (['arrowleft', 'a'].includes(k)) {
        e.preventDefault()
        move(-4, 0)
      }
      if (['arrowright', 'd'].includes(k)) {
        e.preventDefault()
        move(4, 0)
      }
      if (k === 'e' || k === ' ') {
        e.preventDefault()
        interact()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, finished, interact, move])

  if (finished) {
    return (
      <section className="mission-one-wrap">
        <div className="mission-one-end">
          <span className="mission-one-end-icon">
            <Heart size={28} fill="currentColor" />
          </span>

          <p className="mission-one-kicker">
            MEMORY UNLOCKED · 01
          </p>

          <h2>
            The day we <em>met.</em>
          </h2>

          <p>
            บางครั้งความทรงจำ
            ก็เริ่มจากการตัดสินใจเล็ก ๆ
            ที่จะออกไปเจอใครสักคน
          </p>

          <div className="mission-one-memory-note">
            <Sparkles size={16} />
            NEXT MEMORY: หม่าล่าในวันถัดมา ♡
          </div>

          <button className="primary-button" onClick={() => {
            // จบด่านแล้ว ล้างของที่เก็บไว้ เพื่อให้กลับมาเล่นซ้ำได้
            try { localStorage.removeItem(MISSION_ONE_KEY) } catch { /* ignore */ }
            onComplete()
          }}>
            SAVE THIS MEMORY <Check size={16} />
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button
          className="back-button"
          onClick={onBack}
        >
          <ArrowLeft size={15} /> BACK TO MAP
        </button>

        <p className="mission-number">
          MISSION 01 · EXPLORATION
        </p>

        <h2>
          The day <em>we met.</em>
        </h2>

        <p className="body-copy">
          เดินสำรวจพื้นที่ แล้วตามหาเศษเสี้ยวของความทรงจำทั้ง 3 ชิ้น
        </p>
      </div>

      <div className="mission-one-status">
        <span>MEMORIES FOUND</span>

        <div className="mission-one-progress">
          {clues.map((c) => (
            <i
              key={c.id}
              className={found.includes(c.id) ? 'found' : ''}
            />
          ))}
        </div>

        <b>{found.length}/3</b>
      </div>

      <div
        className="explore-world"
        aria-label="พื้นที่สำรวจ ใช้ปุ่มลูกศรหรือ WASD เพื่อเดิน"
      >
        <LakesideScene />

        {clues.map((c) => {
          const done = found.includes(c.id)

          return (
            <button
              key={c.id}
              className={`world-clue ${
                done ? 'is-found' : ''
              } ${
                nearby?.id === c.id ? 'is-near' : ''
              }`}
              style={{
                left: `${c.x}%`,
                top: `${c.y}%`,
              }}
              onClick={() => {
                if (
                  !done &&
                  Math.hypot(
                    player.x - c.x,
                    player.y - c.y,
                  ) < 19
                ) {
                  setActive(c)
                  playClick()
                }
              }}
              aria-label={c.short}
            >
              <span className="world-clue-icon">
                {done ? (
                  <Check size={17} />
                ) : (
                  <ClueIcon type={c.icon} />
                )}
              </span>

              <small>{done ? 'FOUND' : 'MEMORY'}</small>
            </button>
          )
        })}

        <div
          className={`world-player ${isMoving ? 'is-moving' : ''}`}
          style={{
            left: `${player.x}%`,
            top: `${player.y}%`,
          }}
          
        ><img
    src={asset('images/characters/couple-illustration.png')}
    alt="ตัวละครของเราสองคน"
    draggable={false}
  />
  <i />{collectEffect && (
  <span key={Date.now()} className="collect-heart">
    ♡
  </span>
)}
</div>

        <div className="world-caption">
          A QUIET AFTERNOON · SOMEWHERE ON CAMPUS
        </div>
      </div>

      <div className="explore-controls">
        <div className="dpad">
          <button
            className="up"
            onClick={() => move(0, -5)}
            aria-label="เดินขึ้น"
          >
            <ArrowUp />
          </button>

          <button
            className="left"
            onClick={() => move(-5, 0)}
            aria-label="เดินซ้าย"
          >
            <ArrowLeft />
          </button>

          <button
            className="down"
            onClick={() => move(0, 5)}
            aria-label="เดินลง"
          >
            <ArrowDown />
          </button>

          <button
            className="right"
            onClick={() => move(5, 0)}
            aria-label="เดินขวา"
          >
            <ArrowRight />
          </button>
        </div>

        <div className="explore-hint">
          {nearby ? (
            <>
              <b>{nearby.short}</b>
              <span>กด E หรือปุ่มสำรวจ</span>
            </>
          ) : (
            <>
              <b>เดินสำรวจรอบ ๆ</b>
              <span>ใช้ WASD / ลูกศร หรือปุ่มควบคุม</span>
            </>
          )}
        </div>

        <button
          className="explore-action"
          disabled={!nearby}
          onClick={interact}
        >
          <Sparkles size={16} /> สำรวจ
        </button>
      </div>

      {active && (
        <div className="memory-modal-backdrop">
          <div
            className="memory-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="memory-title"
          >
            <div className="memory-modal-mark">
              <ClueIcon type={active.icon} />
            </div>

            <p className="mission-one-kicker">
              A PIECE OF OUR STORY
            </p>

            <h3 id="memory-title">{active.title}</h3>

            <p>{active.detail}</p>

            <button
              className="primary-button"
              onClick={() => {
  setCollectEffect(true)

  window.setTimeout(() => {
    setCollectEffect(false)
  }, 900)

  setFound((v) =>
    v.includes(active.id) ? v : [...v, active.id],
  )

  setActive(null)
}}
            >
              เก็บความทรงจำนี้ไว้ <Heart size={15} />
            </button>
          </div>
        </div>
      )}

      {found.length === 3 && (
        <button
          className="primary-button mission-one-finish"
          onClick={() => setFinished(true)}
        >
          PUT THE MEMORIES TOGETHER <ArrowRight size={16} />
        </button>
      )}
    </section>
  )
}

