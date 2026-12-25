import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, LockKeyhole, RotateCcw, Sparkles, Check, Volume2, VolumeX } from 'lucide-react'
import { ACCESS_CODE, asset } from './config'
import { missions } from './data/missions'
import { useGameProgress } from './hooks/useGameProgress'
import MissionOne from './components/MissionOne.tsx'
import MissionTwo from './components/MissionTwo.tsx'
import MissionThree from './components/MissionThree.tsx'
import MissionFour from './components/MissionFour.tsx'
import MissionFive from './components/MissionFive.tsx'
import MissionSix from './components/MissionSix.tsx'
type Screen = 'title' | 'choose' | 'gacha' | 'reveal' | 'password' | 'map' | 'mission'
type Choice = 'A' | 'B'

// Add your own photos to public/images/characters and update these paths when ready.
const choicePhotos: Record<Choice, string> = {
  A: asset('images/characters/player-a.jpg'),
  B: asset('images/characters/player-b.jpg'),
}
const surprisePhoto = asset('images/characters/surprise.jpg')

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

// Small synthesized UI sounds: no external audio files are required.
function playUiSound(kind: 'click' | 'whoosh' | 'spin' | 'reveal', enabled: boolean) {
  if (!enabled || typeof window === 'undefined') return
  try {
    const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const context = new AudioContextClass()
    const now = context.currentTime
    const master = context.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.exponentialRampToValueAtTime(0.12, now + 0.025)
    master.gain.exponentialRampToValueAtTime(0.0001, now + (kind === 'whoosh' ? 0.8 : 0.55))
    master.connect(context.destination)

    const tone = (frequency: number, start: number, duration: number, type: OscillatorType = 'sine', volume = 0.45) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = type
      oscillator.frequency.setValueAtTime(frequency, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(volume, start + 0.025)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
      oscillator.connect(gain)
      gain.connect(master)
      oscillator.start(start)
      oscillator.stop(start + duration + 0.03)
    }

    if (kind === 'click') tone(620, now, 0.12, 'triangle', 0.3)
    if (kind === 'whoosh') {
      tone(180, now, 0.55, 'sawtooth', 0.12)
      tone(360, now + 0.12, 0.45, 'sine', 0.18)
    }
    if (kind === 'spin') {
      tone(440, now, 0.22, 'sine', 0.22)
      tone(660, now + 0.18, 0.22, 'sine', 0.2)
      tone(880, now + 0.36, 0.28, 'sine', 0.18)
    }
    if (kind === 'reveal') {
      tone(523.25, now, 0.42, 'sine', 0.35)
      tone(659.25, now + 0.1, 0.48, 'sine', 0.28)
      tone(783.99, now + 0.2, 0.6, 'sine', 0.24)
    }
    window.setTimeout(() => { void context.close() }, 1200)
  } catch {
    // Audio is optional; the game remains playable if the browser blocks it.
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('title')
  const [choice, setChoice] = useState<Choice | null>(null)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [activeMission, setActiveMission] = useState(0)
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try { return localStorage.getItem('our-little-universe-sound') !== 'off' } catch { return true }
  })
  const { progress, completeMission, resetProgress } = useGameProgress()

  useEffect(() => {
    if (screen !== 'gacha') return
    playUiSound('spin', soundEnabled)
    const timer = window.setTimeout(() => {
      playUiSound('reveal', soundEnabled)
      setScreen('reveal')
    }, 3400)
    return () => window.clearTimeout(timer)
  }, [screen, soundEnabled])

  function toggleSound() {
    setSoundEnabled(current => {
      const next = !current
      try { localStorage.setItem('our-little-universe-sound', next ? 'on' : 'off') } catch { /* ignore storage restrictions */ }
      return next
    })
  }

  function enterCode() {
    if (code.trim().toUpperCase() === ACCESS_CODE) {
      setError('')
      setScreen('map')
    } else {
      setError('Not quite! Try the little secret again ♡')
    }
  }

  return (
    <main className={`app-shell ${screen === 'gacha' ? 'gacha-active' : ''}`}>
      <div className="paper-grain" aria-hidden="true" />
      <header className="topbar">
        <span className="tiny-mark">✳</span><span>OUR LITTLE UNIVERSE</span>
        <span className="topbar-right">A GAME FOR TWO ♡</span>
        <button className="sound-toggle" onClick={toggleSound} aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'} title={soundEnabled ? 'Sound on' : 'Sound off'}>
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </header>

      {screen === 'title' && (
        <section className="screen title-screen">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="eyebrow"><span /> A LITTLE WORLD, JUST FOR US <span /></div>
          <div className="title-art couple-title-art" aria-label="A hand-drawn illustration of the two of you">
            <span className="star-doodle">✦</span>
            <img src={asset('images/characters/couple-illustration.png')} alt="Illustrated couple: a rose-haired girl and a dark-haired boy with glasses" />
            <span className="spark spark-a">✧</span><span className="spark spark-b">·</span>
          </div>
          <h1>OUR LITTLE<br /><em>UNIVERSE</em></h1>
          <p className="subtitle">A tiny game about two people,<br />one story, and a little bit of chaos.</p>
          <button className="primary-button" onClick={() => { playUiSound('click', soundEnabled); setScreen('choose') }}>LET'S BEGIN <ArrowRight size={16} /></button>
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
            <button className={`choice-card ${choice === 'A' ? 'selected' : ''}`} onClick={() => { playUiSound('click', soundEnabled); setChoice('A') }} aria-pressed={choice === 'A'}>
              <PhotoFrame src={choicePhotos.A} alt="Player A photo" className="choice-photo" />
              <span className="choice-check">{choice === 'A' && <Check size={14} />}</span>
              <b>PLAYER A</b><span className="choice-role">COOL MODE</span>
            </button>
            <button className={`choice-card ${choice === 'B' ? 'selected' : ''}`} onClick={() => { playUiSound('click', soundEnabled); setChoice('B') }} aria-pressed={choice === 'B'}>
              <PhotoFrame src={choicePhotos.B} alt="Player B photo" className="choice-photo" />
              <span className="choice-check">{choice === 'B' && <Check size={14} />}</span>
              <b>PLAYER B</b><span className="choice-role">PHOTOGRAPHER MODE</span>
            </button>
          </div>
          <p className="choice-response" aria-live="polite">{choice ? (choice === 'A' ? 'A bold choice. Are you sure? ♡' : 'A picture-perfect choice. Maybe... ♡') : 'Psst... choose carefully. Or don’t. ♡'}</p>
          <button className="primary-button" disabled={!choice} onClick={() => { playUiSound('whoosh', soundEnabled); setScreen('gacha') }}>THIS ONE! <ArrowRight size={16} /></button>
        </section>
      )}

      {screen === 'gacha' && (
        <section className="gacha-screen" aria-live="polite" aria-label="Character card reveal animation">
          <div className="gacha-stars" aria-hidden="true"><i>✦</i><i>✧</i><i>·</i><i>✧</i><i>✦</i></div>
          <p className="gacha-kicker">A LITTLE UNIVERSE IS CALLING...</p>
          <div className="gacha-card-stage">
            <div className="gacha-aura" />
            <div className="gacha-card">
              <PhotoFrame src={choice ? choicePhotos[choice] : choicePhotos.A} alt="Your chosen character" className="gacha-photo" />
              <span className="gacha-card-shine" />
            </div>
          </div>
          <h2 className="gacha-title">YOUR PARTNER<br /><em>IS REVEALED</em></h2>
          <p className="gacha-caption">A little magic, just for us ♡</p>
          <div className="gacha-loading"><span /></div>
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
          <input id="secret-code" className="code-input" inputMode="numeric" autoComplete="off" value={code} onChange={e => { setCode(e.target.value); setError('') }} onKeyDown={e => e.key === 'Enter' && enterCode()} placeholder="type your secret here..." />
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

      
{screen === 'mission' && activeMission === 0 && (
  <MissionOne
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(0)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

{screen === 'mission' && activeMission === 1 && (
  <MissionTwo
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(1)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

{screen === 'mission' && activeMission === 2 && (
  <MissionThree
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(2)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

{screen === 'mission' && activeMission === 3 && (
  <MissionFour
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(3)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

{screen === 'mission' && activeMission === 4 && (
  <MissionFive
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(4)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

{screen === 'mission' && activeMission === 5 && (
  <MissionSix
    onBack={() => setScreen('map')}
    onComplete={() => {
      completeMission(5)
      setScreen('map')
    }}
    playClick={() => playUiSound('click', soundEnabled)}
  />
)}

      <footer className="site-footer"><span>✳</span> OUR STORY, OUR LITTLE UNIVERSE <span>✳</span></footer>
    </main>
  )
}
