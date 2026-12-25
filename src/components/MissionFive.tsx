// Mission 05: ใส่รหัสเปิดประตู แล้วเลือกว่าจะเดินเข้าหากันยังไงในวันที่ไม่เข้าใจกัน
import { useState, type FormEvent } from 'react'
import { ArrowLeft, Check, Heart, LockKeyhole } from 'lucide-react'
import { MISSION_FIVE_CODE, asset } from '../config'
import '../styles/mission-two.css'
import '../styles/mission-five.css'

type Props = { onBack: () => void; onComplete: () => void; playClick: () => void }
type Round = {
  who: 'her' | 'me' | null
  text: string
  options: { label: string; reply?: string }[] // ไม่มี reply = เลือกแล้วไปต่อ
}

// ===== บทพูดและตัวเลือก แก้ข้อความตรงนี้ได้เลย =====
const rounds: Round[] = [
  {
    who: null,
    text: 'มีบางวันที่เราไม่เข้าใจกัน ต่างคนต่างหันหลัง แล้วก็เงียบ',
    options: [
      { label: 'เงียบแข่งกันไปเลย', reply: 'ผ่านไปสิบนาที ยังไม่มีใครชนะเลย' },
      { label: 'ถามว่าเป็นอะไร แล้วตั้งใจฟัง' },
      { label: 'ส่งสติกเกอร์แมวไปก่อน', reply: 'แมวน่ารักนะ แต่ยังงอนอยู่' },
    ],
  },
  {
    who: 'her',
    text: 'บางทีก็แค่อยากให้ฟัง ไม่ได้อยากให้รีบแก้อะไรเลย',
    options: [
      { label: 'ขอโทษนะ จะฟังให้มากกว่านี้' },
      { label: 'โอเค ๆ ผิดก็ผิด', reply: 'พูดแบบนี้ไม่นับนะ เอาใหม่' },
      { label: 'แต่เธอก็เหมือนกันนะ', reply: 'นี่เรากำลังแข่งกันอยู่เหรอ' },
    ],
  },
  {
    who: 'me',
    text: 'บางทีก็กลัวว่า ถ้าพูดออกไปแล้วมันจะแย่กว่าเดิม',
    options: [
      { label: 'ชวนคุยเรื่องของกินแทน', reply: 'หิวก็หิวอยู่ แต่คุยเรื่องนี้ให้จบก่อนนะ' },
      { label: 'พูดมาเถอะ อยู่ตรงนี้นะ' },
    ],
  },
  {
    who: null,
    text: 'ถ้าย้อนกลับไปเลือกใหม่ได้ จะยังเลือกกันอยู่มั้ย?',
    options: [{ label: 'เลือกเธอ' }, { label: 'ก็เลือกเธออยู่ดี' }, { label: 'ข้อไหนก็เธอ' }],
  },
]

const COUPLE = asset('images/characters/couple-illustration.png')

// step 0 = หันหลังให้กัน ... step 4 = ยืนข้างกัน
function NightScene({ step }: { step: number }) {
  const gap = [178, 150, 108, 72, 44][step]
  return (
    <svg viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="m5-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d6780" /><stop offset="1" stopColor="#b6a3a8" /></linearGradient>
        <linearGradient id="m5-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e5b7ae" /><stop offset="1" stopColor="#fbe7c6" /></linearGradient>
        <clipPath id="m5-girl"><path d="M190 180H598V385H588V445H645V700H600V1260H190Z" /></clipPath>
        <clipPath id="m5-boy"><path d="M615 110H1025V1260H640V660L654 450V385L612 350Z" /></clipPath>
      </defs>
      <rect width="800" height="460" fill="url(#m5-sky)" />
      <g fill="#fff6dc">{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 311) % 800} cy={12 + ((i * 67) % 190)} r={1.5 + (i % 3) * .7} />)}</g>
      <rect width="800" height="460" fill="url(#m5-dawn)" className="m5-fade" opacity={step / 4} />
      <circle cx="400" cy="126" r="46" fill="#fff3d2" /><circle cx="400" cy="126" r="68" fill="#fff3d2" opacity=".25" />
      <path d="M0 330V262q60-38 120-6 56-42 118 0 52-26 100 4 62-36 124 0 56-40 116 2 52-30 104 2 60-34 118-2v68Z" fill="#7f9183" />
      <path d="M0 320Q400 296 800 320V460H0Z" fill="#a5b18f" />
      <path d="M300 460Q360 370 340 311h120q-20 59 40 149Z" fill="#e3d2b8" />
      <g stroke="#6e5d55" strokeWidth="6" strokeLinecap="round">
        <path d="M206 388V178M594 388V178" /><circle cx="206" cy="166" r="13" fill="#fbe2ae" strokeWidth="3" /><circle cx="594" cy="166" r="13" fill="#fbe2ae" strokeWidth="3" />
      </g>
      <g fill="#fbe2ae" opacity=".3"><circle cx="206" cy="166" r="34" /><circle cx="594" cy="166" r="34" /></g>

      <g className="m5-person" style={{ transform: `translate(${400 - gap}px, 176px)` }}>
        <ellipse cy="240" rx="44" ry="7" fill="#4f4640" opacity=".28" />
        <g transform={`scale(${step === 0 ? -.2 : .2} .2) translate(-425 0)`}><image href={COUPLE} width="1230" height="1278" clipPath="url(#m5-girl)" /></g>
      </g>
      <g className="m5-person" style={{ transform: `translate(${400 + gap}px, 174px)` }}>
        <ellipse cy="242" rx="44" ry="7" fill="#4f4640" opacity=".28" />
        <g transform={`scale(${step === 0 ? -.2 : .2} .2) translate(-820 0)`}><image href={COUPLE} width="1230" height="1278" clipPath="url(#m5-boy)" /></g>
      </g>
      {step === 4 && <text x="400" y="176" textAnchor="middle" fontSize="46" fill="#c9767f" className="m5-heart">♥</text>}
    </svg>
  )
}

export default function MissionFive({ onBack, onComplete, playClick }: Props) {
  const [open, setOpen] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [round, setRound] = useState(0)
  const [tried, setTried] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  function unlock(e: FormEvent) {
    e.preventDefault()
    if (code.trim() === MISSION_FIVE_CODE) {
      playClick()
      setOpen(true)
    } else setError('ยังไม่ใช่เลขนี้ ลองนึกถึงห้องปริศนาดูนะ')
  }

  if (!open) {
    return (
      <section className="screen narrow-screen password-screen">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <div className="door-art"><div className="door"><div className="door-panel" /><span className="door-knob" /><span className="door-heart">♡</span></div></div>
        <p className="eyebrow centered">MISSION 05 · THE LOCKED DOOR</p>
        <h2>Still, I <em>choose you.</em></h2>
        <form className="m5-form" onSubmit={unlock}>
          <label className="input-label" htmlFor="m5-code">ใส่รหัส 3 ตัวที่เจอใน Mission 04</label>
          <input
            id="m5-code"
            className="code-input"
            value={code}
            onChange={(e) => { setCode(e.target.value); setError('') }}
            inputMode="numeric"
            autoComplete="off"
            maxLength={MISSION_FIVE_CODE.length}
            placeholder="???"
          />
          {error && <p className="error-text" role="alert">{error}</p>}
          <button className="primary-button" type="submit">OPEN THE DOOR <LockKeyhole size={15} /></button>
        </form>
      </section>
    )
  }

  if (finished) {
    return (
      <section className="mission-one-wrap">
        <div className="mission-one-end m5-end">
          <div className="m2-stage m5-stage"><NightScene step={4} /></div>
          <p className="mission-one-kicker">MEMORY UNLOCKED · 05</p>
          <h2>Still, I <em>choose you.</em></h2>
          <p>
            ไม่ใช่เพราะเราไม่เคยทะเลาะกัน<br />
            แต่เพราะทุกครั้ง เราก็ยังเลือกเดินกลับมาหากัน
          </p>
          <div className="mission-one-memory-note"><Heart size={16} /> เหลืออีกหนึ่งอย่างสุดท้าย...</div>
          <button className="primary-button" onClick={onComplete}>SAVE THIS MEMORY <Check size={16} /></button>
        </div>
      </section>
    )
  }

  const current = rounds[round]
  const lastTried = tried[tried.length - 1]
  const reply = lastTried === undefined ? undefined : current.options[lastTried].reply
  const speaker = reply ? 'อืม...' : current.who === 'her' ? 'เธอ' : current.who === 'me' ? 'เรา' : 'ความทรงจำ'

  function choose(i: number) {
    playClick()
    if (current.options[i].reply) { setTried([...tried, i]); return }
    setTried([])
    if (round === rounds.length - 1) setFinished(true)
    else setRound(round + 1)
  }

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <p className="mission-number">MISSION 05 · CHOICES</p>
        <h2>Still, I <em>choose you.</em></h2>
        <p className="body-copy">เลือกคำตอบที่จะพาเราเดินเข้าหากัน</p>
      </div>
      <div className="m2-stage m5-stage"><NightScene step={round} /></div>
      <div className="m2-dialogue">
        <div aria-live="polite">
          <span className="m2-speaker">{speaker}</span>
          <p key={`${round}-${lastTried}`}>{reply ?? current.text}</p>
        </div>
        <div className="m2-choices">
          {current.options.map((o, i) => (
            <button key={o.label} disabled={tried.includes(i)} onClick={() => choose(i)}>{o.label}</button>
          ))}
        </div>
      </div>
    </section>
  )
}
