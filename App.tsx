import { useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion, AnimatePresence } from 'framer-motion'
import * as THREE from 'three'
import {
  ArrowLeft, ArrowRight, Sparkles, Heart, Laugh, Flame, HandHeart,
  Send, LockKeyhole, Download, RotateCcw, X, Star, Menu
} from 'lucide-react'

type Question = {
  chapter: string
  eyebrow: string
  title: string
  hint: string
  kind?: 'textarea' | 'input' | 'chips'
  options?: string[]
  joke?: string
}

const questions: Question[] = [
  { chapter: '01 / THE RECAP', eyebrow: 'THE 2026 REALITY CHECK', title: 'What did 2026 teach you the hard way?', hint: 'No perfect answers. Just the honest one.', kind: 'textarea', joke: 'Character development was NOT in the syllabus.' },
  { chapter: '01 / THE RECAP', eyebrow: 'A MEMORY TO KEEP', title: 'What is one memory from 2026 you would relive?', hint: 'A person, a place, a random Tuesday. Anything.', kind: 'textarea' },
  { chapter: '01 / THE RECAP', eyebrow: 'QUIET WINS COUNT', title: 'What are you proud of but rarely talk about?', hint: 'This is your space. Give yourself some credit.', kind: 'textarea' },
  { chapter: '01 / THE RECAP', eyebrow: 'THE YEAR IN THREE WORDS', title: 'Describe your 2026 in three words.', hint: 'Be honest. “Bas ho gaya” is a valid answer.', kind: 'input' },
  { chapter: '02 / LET IT GO', eyebrow: 'EMOTIONAL BAGGAGE DEPARTMENT', title: 'Which habit are you leaving in 2026?', hint: 'Name it. You do not have to explain it.', kind: 'textarea', joke: 'Your excuses have been forwarded to HR.' },
  { chapter: '02 / LET IT GO', eyebrow: 'UNFOLLOW THE CHAOS', title: 'What are you done chasing?', hint: 'A person, a version of yourself, approval, perfection…', kind: 'textarea' },
  { chapter: '02 / LET IT GO', eyebrow: 'THE SOFT RESET', title: 'What version of yourself are you ready to outgrow?', hint: 'This answer stays private unless you choose to share it.', kind: 'textarea' },
  { chapter: '03 / LEVEL UP', eyebrow: 'CHARACTER DEVELOPMENT ARC', title: 'What are your biggest resolutions for 2027?', hint: 'One at a time. Dream big, start real.', kind: 'textarea', joke: 'Ambition detected. Execution.exe loading…' },
  { chapter: '03 / LEVEL UP', eyebrow: 'FIRST TIME ENERGY', title: 'What is one thing you want to experience for the first time?', hint: 'Make a little room for the unexpected.', kind: 'textarea' },
  { chapter: '03 / LEVEL UP', eyebrow: 'A PROMISE TO KEEP', title: 'What would make you proud of yourself by December 2027?', hint: 'Imagine it is already the last day of the year.', kind: 'textarea' },
  { chapter: '04 / NO THOUGHTS, JUST VIBES', eyebrow: 'THE UNHINGED DEPARTMENT', title: 'How delusional are your 2027 plans?', hint: 'Choose your current operating system.', kind: 'chips', options: ['Delulu but disciplined', 'Manifesting with zero evidence', 'God has a plan (I hope)', 'One minor inconvenience from quitting'], joke: 'Delulu is the solulu. Terms and conditions apply.' },
  { chapter: '04 / NO THOUGHTS, JUST VIBES', eyebrow: 'KAL SE PAKKA™', title: 'How many times did you say “kal se pakka” in 2026?', hint: 'This is a safe space. We do not judge. Much.', kind: 'chips', options: ['0–10 (suspiciously productive)', '11–50 (average human)', '51–100 (professional)', 'I lost count 💀'] },
  { chapter: '04 / NO THOUGHTS, JUST VIBES', eyebrow: 'THE FINAL BOSS', title: 'What is something you pretend to understand but absolutely do not?', hint: 'Finance? Git? Situationships? Be brave.', kind: 'textarea' },
  { chapter: '05 / TIME CAPSULE', eyebrow: 'DEAR DECEMBER 2027 ME', title: 'Write a letter to your future self.', hint: 'What should they remember? What do you hope has changed?', kind: 'textarea' },
]

type Post = { id: number; topic: string; text: string; reactions: { heart: number; laugh: number; support: number; fire: number } }
const starterPosts: Post[] = [
  { id: 1, topic: 'LET IT GO', text: 'Leaving behind the habit of apologising for taking up space.', reactions: { heart: 18, laugh: 2, support: 31, fire: 9 } },
  { id: 2, topic: '2027 INTENTIONS', text: 'I want to become someone my 2026 self would feel safe with.', reactions: { heart: 42, laugh: 1, support: 27, fire: 16 } },
  { id: 3, topic: 'UNHINGED', text: 'My 2027 plan is to become mysterious. First step: stop oversharing.', reactions: { heart: 11, laugh: 36, support: 4, fire: 19 } },
]

function Portal() {
  const ring = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (ring.current) {
      ring.current.rotation.z += delta * 0.12
      ring.current.rotation.y = Math.sin(Date.now() * 0.0003) * 0.12
    }
    if (inner.current) inner.current.rotation.z -= delta * 0.08
  })
  return (
    <>
      <ambientLight intensity={1.2} />
      <pointLight position={[0, 0, 4]} intensity={5} color="#f1c96b" />
      <pointLight position={[-4, 2, -2]} intensity={2} color="#8d6b35" />
      <mesh ref={ring}><torusGeometry args={[1.45, 0.055, 24, 120]} /><meshStandardMaterial color="#d9b65f" metalness={0.88} roughness={0.22} emissive="#9a6c20" emissiveIntensity={0.6} /></mesh>
      <mesh ref={inner}><torusGeometry args={[1.22, 0.018, 12, 100]} /><meshBasicMaterial color="#ffe7a3" transparent opacity={0.65} /></mesh>
      <mesh position={[0, 0, -0.2]}><circleGeometry args={[1.2, 80]} /><meshBasicMaterial color="#5b3b17" transparent opacity={0.14} /></mesh>
      {Array.from({ length: 38 }, (_, i) => {
        const a = i * 2.399
        const r = 1.8 + (i % 5) * 0.28
        return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, (i % 7 - 3) * 0.14]}><sphereGeometry args={[i % 4 === 0 ? 0.025 : 0.012, 8, 8]} /><meshBasicMaterial color={i % 3 === 0 ? '#fff0bd' : '#c99c47'} transparent opacity={0.75} /></mesh>
      })}
    </>
  )
}
function Scene() {
  return <div className="scene"><Canvas camera={{ position: [0, 0, 5.7], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}><Portal /></Canvas></div>
}

const App = () => {
  const [screen, setScreen] = useState<'home' | 'letter' | 'journey' | 'results' | 'wall' | 'admin'>('home')
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [index, setIndex] = useState(0)
  const [name, setName] = useState('')
  const [share, setShare] = useState<Record<number, boolean>>({})
  const [posts, setPosts] = useState<Post[]>(starterPosts)
  const [filter, setFilter] = useState('ALL')
  const [toast, setToast] = useState('')
  const [secretOpen, setSecretOpen] = useState(false)
  const [adminPass, setAdminPass] = useState('')
  const [adminUnlocked, setAdminUnlocked] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const q = questions[index]
  const progress = Math.round(((index + 1) / questions.length) * 100)
  const personality = useMemo(() => {
    const text = Object.values(answers).join(' ').toLowerCase()
    if (/dream|hope|love|kind|people|family/.test(text)) return 'The Hopeful Romantic'
    if (/work|goal|discipline|build|learn|career/.test(text)) return 'The Quiet Architect'
    if (/laugh|fun|chaos|delulu|wild/.test(text)) return 'The Beautiful Wildcard'
    return 'The Becoming One'
  }, [answers])

  const notify = (message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 2400)
  }
  const begin = () => setScreen('letter')
  const next = () => {
    if (!answers[index]?.trim()) {
      notify('A little honesty before we continue.')
      return
    }
    if (index === questions.length - 1) setScreen('results')
    else setIndex((v) => v + 1)
  }
  const back = () => index === 0 ? setScreen('letter') : setIndex((v) => v - 1)
  const publish = () => {
    const shared = questions.flatMap((question, i) => share[i] && answers[i]?.trim()
      ? [{ id: Date.now() + i, topic: i < 4 ? '2026 RECAP' : i < 7 ? 'LET IT GO' : i < 10 ? '2027 INTENTIONS' : 'UNHINGED', text: answers[i], reactions: { heart: 0, laugh: 0, support: 0, fire: 0 } }]
      : [])
    if (shared.length) setPosts((current) => [...shared, ...current])
    setScreen('wall')
    notify(shared.length ? 'Your words joined the wall.' : 'Welcome to the community wall.')
  }
  const react = (id: number, kind: keyof Post['reactions']) => {
    setPosts((current) => current.map((post) => post.id === id ? { ...post, reactions: { ...post.reactions, [kind]: post.reactions[kind] + 1 } } : post))
  }
  const downloadLetter = () => {
    const content = `THE NEXT CHAPTER — 2027\n${name || 'A note to my future self'}\n\n${questions.map((item, i) => `${item.title}\n${answers[i] || '—'}\n`).join('\n')}`
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'my-next-chapter-2027.txt'
    link.click()
    URL.revokeObjectURL(url)
    notify('Your keepsake is ready.')
  }
  const restart = () => {
    setAnswers({})
    setShare({})
    setIndex(0)
    setName('')
    setScreen('home')
  }

  const renderNav = (target: 'home' | 'wall') => {
    setScreen(target)
    setMenuOpen(false)
  }

  const adminRows = questions.flatMap((question, i) => answers[i] ? [{ question: question.title, answer: answers[i] }] : [])

  return (
    <div className="app-shell">
      <div className="noise" />
      <header className="topbar">
        <button className="wordmark" onClick={() => renderNav('home')}><span className="wordmark-mark">✳</span> THE NEXT CHAPTER</button>
        <div className="top-actions">
          <span className="year-pill">2027 EDITION</span>
          <button className="icon-btn menu-btn" aria-label="Open menu" onClick={() => setMenuOpen((v) => !v)}><Menu size={16} /></button>
          <button className="icon-btn" aria-label="Community wall" onClick={() => renderNav('wall')}><Heart size={15} /></button>
        </div>
      </header>
      {menuOpen && <div className="wall-filters"><button onClick={() => renderNav('home')}>HOME</button><button onClick={() => renderNav('wall')}>COMMUNITY</button></div>}
      <main>
        <AnimatePresence mode="wait">
          {screen === 'home' && (
            <motion.section key="home" className="hero page" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}>
              <div className="hero-copy">
                <div className="eyebrow"><span className="eyebrow-line" /> A YEAR ENDS. A STORY DOESN'T.</div>
                <h1>The Next<br /><em>Chapter.</em></h1>
                <p className="hero-sub">A little space to look back at <span>2026</span>, let go of what you need to, and step into <span>2027</span> as yourself.</p>
                <div className="hero-ctas"><button className="gold-button" onClick={begin}>BEGIN YOUR RECAP <ArrowRight size={15} /></button><button className="text-button" onClick={() => setScreen('wall')}>VISIT THE WALL <span>↗</span></button></div>
                <div className="hero-foot"><span>14 QUESTIONS / ONE FRESH START</span><span>TAKE YOUR TIME <span className="tiny-arrow">✳</span></span></div>
              </div>
              <div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><Scene /><span className="art-label label-top">A NEW BEGINNING</span><span className="art-label label-bottom">EST. 2027</span><div className="floating-note note-one">LEAVE ROOM FOR MAGIC</div><div className="floating-note note-two">YOUR STORY CONTINUES ↗</div><button className="secret-orb" onClick={() => setSecretOpen((v) => !v)} aria-label="A little secret"><Star size={14} /></button>{secretOpen && <div className="secret-card"><button onClick={() => setSecretOpen(false)} aria-label="Close"><X size={13} /></button><b>A LITTLE REMINDER</b><span>You made it here. That counts.</span></div>}</div>
              <div className="hero-bottomline"><span>REFLECT / RELEASE / REIMAGINE</span><span>SCROLL INTO YOUR NEXT CHAPTER ↓</span></div>
            </motion.section>
          )}
          {screen === 'letter' && (
            <motion.section key="letter" className="letter-page page narrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="section-kicker">A NOTE BEFORE WE BEGIN <span>✳</span></div>
              <div className="letter-paper"><div className="paper-top"><span>TO WHOEVER NEEDS THIS</span><span>001 / 2027</span></div><h2>Hey, you.</h2><p>I don't know what this year looked like for you.</p><p>Maybe you achieved things you once thought impossible. Maybe you failed, lost people, lost motivation, or simply survived days nobody knows about.</p><p>But I hope you don't carry every disappointment into another year.</p><p>You deserve another chance.</p><p className="gold-script">And this time, give yourself one.</p><div className="letter-sign">— A friend <span>✳</span></div></div>
              <div className="letter-bottom"><div className="name-entry"><label htmlFor="display-name">WHAT SHOULD WE CALL YOU? <span>OPTIONAL</span></label><input id="display-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" /></div><button className="gold-button" onClick={() => setScreen('journey')}>I'M READY <ArrowRight size={15} /></button></div>
            </motion.section>
          )}
          {screen === 'journey' && (
            <motion.section key="journey" className="journey-page page" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className="journey-head"><div className="section-kicker">YOUR PERSONAL RECAP <span>✳</span></div><div className="progress-copy">CHAPTER {String(index + 1).padStart(2, '0')} <span>{progress}% COMPLETE</span></div><div className="progress-track"><div style={{ width: `${progress}%` }} /></div></div>
              <div className="question-layout"><div className="question-aside"><span className="aside-number">{String(index + 1).padStart(2, '0')}<i>/ {String(questions.length).padStart(2, '0')}</i></span><div className="aside-decoration">✳</div><span className="aside-note">NO WRONG ANSWERS.<br />ONLY YOUR ANSWERS.</span></div>
                <div className="question-main"><div className="question-eyebrow">{q.eyebrow}</div><h2>{q.title}</h2><p className="question-hint">{q.hint}</p>
                  {q.kind === 'chips' ? <div className="choice-grid">{q.options?.map((option) => <button key={option} className={`choice ${answers[index] === option ? 'selected' : ''}`} onClick={() => setAnswers((current) => ({ ...current, [index]: option }))}>{option}<span>{answers[index] === option ? '✓' : '+'}</span></button>)}</div> : q.kind === 'input' ? <input className="answer-input" value={answers[index] || ''} onChange={(e) => setAnswers((current) => ({ ...current, [index]: e.target.value }))} placeholder="Your answer…" /> : <textarea className="answer-area" value={answers[index] || ''} onChange={(e) => setAnswers((current) => ({ ...current, [index]: e.target.value }))} placeholder="Take your time. Write what feels true…" />}
                  {q.joke && <div className="joke-strip"><span>✳</span>{q.joke}</div>}
                  <label className="share-answer"><input type="checkbox" checked={!!share[index]} onChange={(e) => setShare((current) => ({ ...current, [index]: e.target.checked }))} /> Share this answer anonymously on the community wall <span>(optional — private by default)</span></label>
                  <div className="question-controls"><button className="back-button" onClick={back}><ArrowLeft size={15} /> BACK</button><span className="autosave-note"><span className="save-dot" /> YOUR ANSWER STAYS IN THIS SESSION</span><button className="gold-button" onClick={next}>{index === questions.length - 1 ? 'REVEAL MY 2027' : 'CONTINUE'} <ArrowRight size={15} /></button></div>
                </div>
              </div>
              <div className="journey-footer"><span>{q.chapter}</span><span>TAKE A BREATH BETWEEN QUESTIONS.</span></div>
            </motion.section>
          )}
          {screen === 'results' && (
            <motion.section key="results" className="results-page page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="section-kicker">THE UNIVERSE HAS REVIEWED YOUR APPLICATION <span>✳</span></div><div className="reveal-grid"><div className="result-copy"><div className="result-overline">YOUR 2027 CHARACTER ARCHETYPE</div><h2>{personality.split(' ').slice(0, 2).join(' ')}<br /><em>{personality.split(' ').slice(2).join(' ')}</em></h2><p>Not a prediction. A reminder that your next chapter is yours to write. And maybe, just maybe, this is your year to actually follow through.</p><div className="result-stats"><div><b>{Object.keys(answers).length}</b><span>THOUGHTS SHARED</span></div><div><b>∞</b><span>PLOT TWISTS LEFT</span></div><div><b>2027</b><span>YOUR YEAR, MAYBE?</span></div></div></div>
                <div className="result-card"><div className="card-top"><span>THE NEXT CHAPTER</span><span>2027 / 001</span></div><div className="card-star">✳</div><div className="card-name">{name || 'THE NEXT CHAPTER'}</div><div className="card-type">{personality.toUpperCase()}</div><div className="card-bottom"><span>ISSUED: 01 / 2027</span><span>✦ ✦ ✦</span></div></div></div>
              <div className="results-actions"><button className="gold-button" onClick={downloadLetter}><Download size={15} /> DOWNLOAD YOUR KEEPSAKE</button><button className="outline-button" onClick={publish}><Send size={15} /> SHARE SELECTED ANSWERS</button><button className="text-button" onClick={() => setScreen('wall')}>VISIT THE WALL ↗</button><button className="text-button" onClick={restart}><RotateCcw size={14} /> START AGAIN</button></div>
              <div className="contact-panel"><div><div className="section-kicker">A NOTE FOR LATER</div><h3>Keep a little hope handy.</h3><p>This demo keeps your answers in this browser session only. Nothing is sent to a server.</p></div><p className="privacy-warning">Your reflections are personal. Share only what you are comfortable making public.</p></div>
            </motion.section>
          )}
          {screen === 'wall' && (
            <motion.section key="wall" className="wall-page page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="wall-heading"><div><div className="section-kicker">A LITTLE LESS ALONE <span>✳</span></div><h2>The <em>collective</em><br />plot twist.</h2><p>Small hopes. Big feelings. Shared anonymously.</p></div><div className="wall-count"><b>{posts.length.toString().padStart(2, '0')}</b><span>NOTES FROM<br />THE UNIVERSE</span></div></div>
              <div className="wall-filters">{['ALL', 'LET IT GO', '2027 INTENTIONS', 'UNHINGED', '2026 RECAP'].map((value) => <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{value}</button>)}</div>
              <div className="post-grid">{posts.filter((post) => filter === 'ALL' || post.topic === filter).map((post, i) => <motion.article className="post-card" key={post.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}><div className="post-top"><span>{post.topic}</span><span>ANONYMOUS / 2027</span></div><p>“{post.text}”</p><div className="post-reactions"><button onClick={() => react(post.id, 'heart')}><Heart size={14} /> {post.reactions.heart}</button><button onClick={() => react(post.id, 'laugh')}><Laugh size={14} /> {post.reactions.laugh}</button><button onClick={() => react(post.id, 'support')}><HandHeart size={14} /> {post.reactions.support}</button><button onClick={() => react(post.id, 'fire')}><Flame size={14} /> {post.reactions.fire}</button></div></motion.article>)}</div>
              <div className="wall-bottom"><span>BE KIND. EVERY NOTE HAS A HUMAN BEHIND IT.</span><button className="gold-button" onClick={() => setScreen('home')}>WRITE YOUR CHAPTER <ArrowRight size={15} /></button></div>
            </motion.section>
          )}
          {screen === 'admin' && (
            <motion.section key="admin" className="admin-page page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="section-kicker">PRIVATE SPACE <span>✳</span></div><div className="admin-warning"><LockKeyhole size={24} /><h2>Admin preview</h2><p>This is a local preview only. Secure admin authentication and private database access have not been connected.</p><input type="password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} placeholder="Demo preview phrase" /><button className="gold-button" onClick={() => setAdminUnlocked(true)}>VIEW PREVIEW <ArrowRight size={15} /></button></div>{adminUnlocked && <div className="admin-preview"><div className="admin-metrics"><div><b>01</b><span>LOCAL SESSION</span></div><div><b>{adminRows.length}</b><span>ANSWERS IN THIS SESSION</span></div><div><b>—</b><span>CONTACT OPT-INS</span></div></div>{adminRows.map((row) => <div className="admin-row" key={row.question}><b>{row.question}</b><span>{row.answer}</span></div>)}</div>}</motion.section>
          )}
        </AnimatePresence>
      </main>
      <footer className="site-footer"><span>© THE NEXT CHAPTER / 2027</span><span>MADE WITH A LITTLE HOPE & A LOT OF TABS OPEN</span><button onClick={() => setScreen('admin')}>ADMIN ↗</button></footer>
      <AnimatePresence>{toast && <motion.div className="toast" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><Sparkles size={15} />{toast}</motion.div>}</AnimatePresence>
    </div>
  )
}
export default App
