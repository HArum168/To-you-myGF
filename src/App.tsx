import { useState } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, RotateCcw, Sparkles, Star, Check } from 'lucide-react'
import { ACCESS_CODE } from './config'
import { missions } from './data/missions'
import { useGameProgress } from './hooks/useGameProgress'

type Screen = 'title' | 'choose' | 'reveal' | 'password' | 'map' | 'mission'
type Choice = 'A' | 'B'

// Add your own photos to public/images/characters and update these paths when ready.
const choicePhotos: Record<Choice, string> = {
  A: '/images/characters/player-a.jpg',
  B: '/images/characters/player-b.jpg',
}
const surprisePhoto = '/images/characters/surprise.jpg'

function PhotoFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`photo-frame ${className}`}>
      {!failed ? (
        <img src={src} alt={alt} onError={() => setFailed(true)} />
      ) : (
        <div className="photo-empty"><span>♡</span><small>YOUR PHOTO GOES HERE</small></div>
      )}
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [choice, setChoice] = useState<Choice | null>(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [activeMission, setActiveMission] = useState(0)
  const { progress, completeMission, resetProgress } = useGameProgress()

  function enterCode() {
    if (code.trim().toUpperCase() === ACCESS_CODE) {
      setError('')
      setScreen('map')
    } else {
      setError('Not quite! Try the little secret again ♡')
    }
  }

  const mission = missions[activeMission]

  return (
    <main className="app-shell">
      <div className="paper-grain" aria-hidden="true" />
      <header className="topbar">
        <span className="tiny-mark">✳</span><span>OUR LITTLE UNIVERSE</span>
        <span className="topbar-right">A GAME FOR TWO ♡</span>
      </header>

      {screen === 'title' && (
        <section className="screen title-screen">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="eyebrow"><span /> A LITTLE WORLD, JUST FOR US <span /></div>
          <div className="title-art" aria-label="Two little stars">
            <span className="star-doodle">✦</span>
            <div className="character character-left"><i>♡</i></div>
            <div className="character character-right"><i>✦</i></div>
            <span className="spark spark-a">✧</span><span className="spark spark-b">·</span>
          </div>
          <h1>OUR LITTLE<br /><em>UNIVERSE</em></h1>
          <p className="subtitle">A tiny game about two people,<br />one story, and a little bit of chaos.</p>
          <button className="primary-button" onClick={() => setScreen('choose')}>LET'S BEGIN <ArrowRight size={16} /></button>
          <p className="micro-note">made with a little love & a lot of memories</p>
        </section>
      )}

      {screen === 'choose' && (
        <section className="screen narrow-screen choose-screen">
          <button className="back-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> BACK</button>
          <p className="eyebrow centered">PRE-MISSION 00</p>
          <h2>CHOOSE YOUR<br /><em>DESTINY ♡</em></h2>
          <p className="body-copy">Who would you like to take on this little adventure?</p>
          <div className="choice-grid">
            <button className={`choice-card ${choice === 'A' ? 'selected' : ''}`} onClick={() => setChoice('A')} aria-pressed={choice === 'A'}>
              <PhotoFrame src={choicePhotos.A} alt="Player A photo" className="choice-photo" />
              <span className="choice-check">{choice === 'A' && <Check size={14} />}</span>
              <b>PLAYER A</b><span className="choice-role">COOL MODE</span>
            </button>
            <button className={`choice-card ${choice === 'B' ? 'selected' : ''}`} onClick={() => setChoice('B')} aria-pressed={choice === 'B'}>
              <PhotoFrame src={choicePhotos.B} alt="Player B photo" className="choice-photo" />
              <span className="choice-check">{choice === 'B' && <Check size={14} />}</span>
              <b>PLAYER B</b><span className="choice-role">PHOTOGRAPHER MODE</span>
            </button>
          </div>
          <p className="choice-response" aria-live="polite">{choice ? (choice === 'A' ? 'A bold choice. Are you sure? ♡' : 'A picture-perfect choice. Maybe... ♡') : 'Psst... choose carefully. Or don’t. ♡'}</p>
          <button className="primary-button" disabled={!choice} onClick={() => setScreen('reveal')}>THIS ONE! <ArrowRight size={16} /></button>
        </section>
      )}

      {screen === 'reveal' && (
        <section className="screen narrow-screen reveal-screen">
          <div className="reveal-stamp">GOTCHA!</div>
          <p className="eyebrow centered reveal-question">DID YOU REALLY THINK YOU COULD CHOOSE?</p>
          <div className="reveal-pair" aria-label="Both choices come together">
            <PhotoFrame src={choicePhotos.A} alt="Player A" className="reveal-card reveal-a" />
            <PhotoFrame src={choicePhotos.B} alt="Player B" className="reveal-card reveal-b" />
          </div>
          <div className="reveal-hearts"><span>♡</span><span>♡</span><span>♡</span></div>
          <h2>HAHAHAHA!<br /><em>GOTCHA! ♡</em></h2>
          <p className="body-copy">ไม่ว่าจะเลือกคนไหน...<br />ก็หนีคนนี้ไม่พ้นหรอก!</p>
          <PhotoFrame src={surprisePhoto} alt="Surprise photo" className="surprise-photo" />
          <p className="micro-note">Congratulations! You unlocked the REAL companion.</p>
          <button className="primary-button" onClick={() => setScreen('password')}>OK... I ACCEPT MY DESTINY <ArrowRight size={16} /></button>
        </section>
      )}

      {screen === 'password' && (
        <section className="screen narrow-screen password-screen">
          <button className="back-button" onClick={() => setScreen('reveal')}><ArrowLeft size={15} /> BACK</button>
          <div className="door-art"><div className="door"><div className="door-panel" /><span className="door-knob" /><span className="door-heart">♡</span></div><Sparkles className="door-spark" size={23} /></div>
          <p className="eyebrow centered">PAGE 01 · THE SECRET GATE</p><h2>A LITTLE<br /><em>SECRET...</em></h2>
          <p className="body-copy">Some doors only open with a secret<br />that belongs to the two of us.</p>
          <label className="input-label" htmlFor="secret-code">ENTER THE SECRET CODE</label>
          <input id="secret-code" className="code-input" value={code} onChange={e => { setCode(e.target.value); setError('') }} onKeyDown={e => e.key === 'Enter' && enterCode()} placeholder="type your secret here..." />
          <p className="hint">HINT: Something only we know ♡</p>{error && <p className="error-text" role="alert">{error}</p>}
          <button className="primary-button" onClick={enterCode}>UNLOCK THE DOOR <LockKeyhole size={15} /></button>
        </section>
      )}

      {screen === 'map' && (
        <section className="screen map-screen">
          <p className="eyebrow centered">WELCOME TO OUR WORLD</p><h2>OUR LITTLE <em>JOURNEY</em></h2><p className="body-copy">Every little memory leads to another.</p>
          <div className="map-path">
            {missions.map((item, index) => {
              const unlocked = index <= progress.unlocked
              const done = progress.completed.includes(index)
              return (
                <button key={item.id} className={`map-node node-${index} ${unlocked ? 'unlocked' : 'locked'} ${done ? 'done' : ''}`} disabled={!unlocked} onClick={() => { setActiveMission(index); setScreen('mission') }}>
                  <span className="node-icon">{done ? '✓' : unlocked ? (index === 5 ? '♡' : '✧') : <LockKeyhole size={15} />}</span>
                  <span className="node-number">{String(index + 1).padStart(2, '0')}</span><b>{item.title}</b>
                  <small>{unlocked ? item.subtitle : 'LOCKED · COMPLETE THE PREVIOUS MISSION'}</small>
                </button>
              )
            })}
          </div>
          <div className="map-footer"><span>{progress.completed.length} / {missions.length} MEMORIES UNLOCKED</span><button className="text-button" onClick={() => { if (confirm('Reset all game progress?')) resetProgress() }}><RotateCcw size={13} /> RESET</button></div>
        </section>
      )}

      {screen === 'mission' && (
        <section className="screen narrow-screen mission-screen">
          <button className="back-button" onClick={() => setScreen('map')}><ArrowLeft size={15} /> BACK TO MAP</button>
          <div className="mission-number">MISSION {String(activeMission + 1).padStart(2, '0')}</div>
          <div className="mission-illustration"><div className="floating-star">✧</div><div className="mission-sun">☼</div><div className="mission-hill hill-one" /><div className="mission-hill hill-two" /><div className="mission-heart">♡</div></div>
          <h2>{mission.title}</h2><p className="mission-subtitle">{mission.subtitle}</p><p className="body-copy mission-description">{mission.description}</p>
          <div className="coming-soon"><Star size={15} /> MISSION GAMEPLAY IS NEXT <Star size={15} /></div>
          <p className="micro-note">ตอนนี้เป็นโครงเริ่มต้นของด่าน เราจะเติมเกมเพลย์จริงในขั้นต่อไป</p>
          <button className="primary-button" onClick={() => { completeMission(activeMission); setScreen('map') }}>MARK AS TEST-COMPLETE <ArrowRight size={16} /></button>
          <button className="text-button centered-button" onClick={() => setScreen('map')}>BACK TO JOURNEY</button>
        </section>
      )}

      <footer className="site-footer"><span>✳</span> OUR STORY, OUR LITTLE UNIVERSE <span>✳</span></footer>
    </main>
  )
}
