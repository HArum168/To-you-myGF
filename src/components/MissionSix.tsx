// Mission 06: จดหมายในซอง (ข้อความทั้งหมดอยู่ใน src/data/letter.ts)
import { asset } from '../config'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ChevronDown } from 'lucide-react'
import { letter } from '../data/letter'
import '../styles/mission-six.css'

type Props = { onBack: () => void; onComplete: () => void; playClick: () => void }

export default function MissionSix({ onBack, onComplete, playClick }: Props) {
  const [stage, setStage] = useState<'envelope' | 'opening' | 'letter' | 'end'>('envelope')
  const paper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (stage !== 'opening') return
    const timer = window.setTimeout(() => setStage('letter'), 1300)
    return () => window.clearTimeout(timer)
  }, [stage])

  // แต่ละบรรทัดปรากฏเมื่อเลื่อนมาถึง
  useEffect(() => {
    const root = paper.current
    if (stage !== 'letter' || !root) return
    root.focus({ preventScroll: true })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { root, rootMargin: '0px 0px -22% 0px' })
    root.querySelectorAll('.m6-line').forEach((line) => observer.observe(line))
    return () => observer.disconnect()
  }, [stage])

  if (stage === 'end') {
    return (
      <section className="mission-one-wrap m6-ending">
        <div className="m6-hearts" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i * 0.7) % 6}s`, fontSize: 16 + (i % 4) * 7 }}>♥</i>
          ))}
        </div>
        <div className="mission-one-end">
          <img className="m6-couple" src={asset('images/characters/couple-illustration.png')} alt="ตัวละครของเราสองคน" />
          <p className="mission-one-kicker">THE BEST PART OF MY WORLD</p>
          <h2><em>{letter.endingTitle}</em></h2>
          <p>{letter.endingText}</p>
          <button className="primary-button m6-save" onClick={onComplete}>KEEP THIS FOREVER <Check size={16} /></button>
        </div>
      </section>
    )
  }

  return (
    <section className="mission-one-wrap">
      <div className="mission-one-heading">
        <button className="back-button" onClick={onBack}><ArrowLeft size={15} /> BACK TO MAP</button>
        <p className="mission-number">MISSION 06 · THE LAST PAGE</p>
        <h2>A letter <em>for you.</em></h2>
      </div>

      {stage !== 'letter' ? (
        <div className="m6-drop">
          <button
            className={`m6-envelope ${stage === 'opening' ? 'is-open' : ''}`}
            disabled={stage === 'opening'}
            onClick={() => { playClick(); setStage('opening') }}
            aria-label="เปิดซองจดหมาย"
          >
            <span className="m6-back" />
            <span className="m6-sheet" />
            <span className="m6-front" />
            <span className="m6-flap" />
            <span className="m6-seal">♥</span>
            <span className="m6-to">{letter.envelopeTo}</span>
          </button>
          <p className="m6-tip">แตะที่ซองเพื่อเปิดอ่าน</p>
        </div>
      ) : (
        <>
          <p className="m6-tip">ค่อย ๆ เลื่อนอ่านทีละบรรทัดนะ <ChevronDown size={16} /></p>
          <div className="m6-paper" ref={paper} tabIndex={0} role="region" aria-label="จดหมาย เลื่อนเพื่ออ่าน">
            <p className="m6-line m6-greeting">{letter.greeting}</p>
            {letter.lines.map((line, i) => <p key={i} className="m6-line">{line}</p>)}
            <p className="m6-line m6-sign">{letter.closing}<br /><strong>{letter.signature}</strong></p>
            <div className="m6-line m6-next">
              <button className="primary-button" onClick={() => { playClick(); setStage('end') }}>ONE LAST THING <ArrowRight size={16} /></button>
            </div>
          </div>
        </>
      )}
    </section>
  )
}
