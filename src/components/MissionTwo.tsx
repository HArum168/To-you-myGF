import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CloudRain, Sparkles } from 'lucide-react'
import BarefootWalk, { hearts, type WalkResult } from './BarefootWalk'
import { FestivalScene } from './RainyArt'
import '../styles/mission-two.css'

type Props = { onBack: () => void; onComplete: () => void; playClick: () => void }
type Speaker = 'her' | 'me' | null
type Line = { who: Speaker; text: string; swapped?: boolean }

// ===== บทสนทนา แก้ข้อความตรงนี้ได้เลย =====
const opening: Line[] = [
  { who: null, text: 'วันนั้นที่มหาวิทยาลัยมีงานเทศกาล แล้วอยู่ดี ๆ ฝนก็เทลงมา' },
  { who: 'her', text: 'แย่แล้ว วันนี้ใส่รองเท้าผ้าใบมาด้วย...' },
  { who: null, text: 'ตอนนั้นเรายังเป็นแค่เพื่อนกัน เธอมองรองเท้าแตะของเรา แล้วเงยหน้าขึ้นมา' },
  { who: 'her', text: 'ขอยืมรองเท้าหน่อยได้มั้ย?' },
]

const jokes: { label: string; reply: string }[] = [
  { label: 'แล้วเราจะใส่อะไรล่ะ?', reply: 'เท้าเปล่าไง เท่ดีออก' },
  { label: 'ค่าเช่าชั่วโมงละ 20 บาท', reply: 'แพงจัง จ่ายเป็นรอยยิ้มแทนได้มั้ย?' },
]

const lending: Line[] = [
  { who: 'me', text: 'เอาไปใส่เลย เดี๋ยวเราเดินเท้าเปล่าเอง', swapped: true },
  { who: 'her', text: 'จริงเหรอ? ใหญ่ไปนิดนึง แต่ขอบคุณนะ', swapped: true },
  { who: null, text: 'แล้วเราก็เดินกลับด้วยกัน ข้ามสะพานที่เปียกฝนไปทั้งสะพาน', swapped: true },
]

export default function MissionTwo({ onBack, onComplete, playClick }: Props) {
  const [stage, setStage] = useState<'opening' | 'choice' | 'lending' | 'walk' | 'end'>('opening')
  const [index, setIndex] = useState(0)
  const [asked, setAsked] = useState<number[]>([])
  const [result, setResult] = useState<WalkResult>({ ouch: 0, hearts: 0 })

  if (stage === 'end') {
    return (
      <section className="mission-one-wrap">
        <div className="mission-one-end">
          <span className="mission-one-end-icon"><CloudRain size={28} /></span>
          <p className="mission-one-kicker">MEMORY UNLOCKED · 02</p>
          <h2>One barefoot <em>walk home.</em></h2>
          <p>
            วันนั้นเราให้เธอยืมแค่รองเท้า<br />
            ไม่รู้เลยว่าจะได้เดินข้างกันมาไกลขนาดนี้
          </p>
          <div className="m2-result">
            <span><b>{result.hearts}/{hearts.length}</b>หัวใจที่เก็บได้</span>
            <span><b>{result.ouch}</b>ครั้งที่เท้าเจ็บ</span>
          </div>
          <div className="mission-one-memory-note">
            <Sparkles size={16} />
            {result.ouch === 0 ? 'เท้าเปล่าระดับตำนาน ไม่เจ็บเลยสักครั้ง' : 'เจ็บเท้านิดหน่อย แต่คุ้มมาก ♡'}
          </div>
          <button className="primary-button" onClick={onComplete}>
            SAVE THIS MEMORY <Check size={16} />
          </button>
        </div>
      </section>
    )
  }

  const lastJoke = asked[asked.length - 1]
  const line: Line =
    stage === 'lending' ? lending[index]
      : stage === 'opening' ? opening[index]
        : lastJoke === undefined ? opening[opening.length - 1]
          : { who: 'her', text: jokes[lastJoke].reply }

  function next() {
    playClick()
    const lines = stage === 'lending' ? lending : opening
    if (index < lines.length - 1) {
      setIndex(index + 1)
      // บรรทัดสุดท้ายของช่วงเปิดคือคำถาม ให้ตัวเลือกขึ้นมาพร้อมกัน
      if (stage === 'opening' && index + 1 === lines.length - 1) setStage('choice')
    } else if (stage === 'lending') setStage('walk')
  }

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <p className="mission-number">MISSION 02 · A RAINY DAY</p>
        <h2>The lost <em>slippers.</em></h2>
        <p className="body-copy">วันที่ฝนตก กับรองเท้าหนึ่งคู่ที่ถูกยืมไป</p>
      </div>

      {stage === 'walk' ? (
        <BarefootWalk
          playClick={playClick}
          onFinish={(r) => { setResult(r); setStage('end') }}
        />
      ) : (
        <>
          <div className="m2-stage m2-festival">
            <FestivalScene swapped={!!line.swapped} speaker={line.who} />
          </div>

          <div className="m2-dialogue">
            <div aria-live="polite">
              <span className="m2-speaker">{line.who === 'her' ? 'เธอ' : line.who === 'me' ? 'เรา' : 'ความทรงจำ'}</span>
              <p key={line.text}>{line.text}</p>
            </div>
            {stage === 'choice' ? (
              <div className="m2-choices">
                <button className="is-main" onClick={() => { playClick(); setIndex(0); setStage('lending') }}>เอาไปใส่เลย!</button>
                {jokes.map((joke, i) => (
                  <button key={joke.label} disabled={asked.includes(i)} onClick={() => { playClick(); setAsked([...asked, i]) }}>{joke.label}</button>
                ))}
              </div>
            ) : (
              <button className="primary-button" onClick={next}>
                {stage === 'lending' && index === lending.length - 1 ? 'เดินกลับกัน' : 'ต่อไป'} <ArrowRight size={16} />
              </button>
            )}
          </div>
        </>
      )}
    </section>
  )
}
