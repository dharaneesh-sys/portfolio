import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import portfolioData from '../data/portfolio.json'

const HeroCollage = lazy(() => import('./HeroCollage'))

/* ══════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════ */

function useScramble(text, delay = 800) {
  const [display, setDisplay] = useState(() => text.replace(/[^. ]/g, '░'))
  const CHARS = 'abcdefghijklmnopqrstuvwxyz'
  useEffect(() => {
    let frame = 0; const TOTAL = 12
    const timer = setTimeout(() => {
      const id = setInterval(() => {
        frame++
        const revealed = Math.floor((frame / TOTAL) * text.length)
        setDisplay(Array.from(text).map((ch, i) => {
          if (ch === '.' || ch === ' ') return ch
          if (i < revealed) return ch
          return CHARS[Math.floor(Math.random() * CHARS.length)]
        }).join(''))
        if (frame >= TOTAL) { clearInterval(id); setDisplay(text) }
      }, 75)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, delay])
  return display
}

/* Scrambled name isolated in its own component so each scramble frame only
   re-renders the H1 (not the whole hero collage). A hidden sizer keeps the
   H1 at the final text width, so the reveal causes zero layout shift. */
function ScrambledName({ text }) {
  const display = useScramble(text, 600)
  return (
    <h1 className="canvas-name" aria-label={text}>
      <span aria-hidden="true" className="canvas-name-sizer">{text}</span>
      <span aria-hidden="true" className="canvas-name-text">{display}</span>
    </h1>
  )
}

function useParallax() {
  const ref = useRef({ x: 0, y: 0 })
  useEffect(() => {
    // Skip parallax on mobile / touch devices to save CPU
    const isMobile = window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window
    if (isMobile) return
    const fn = (e) => {
      ref.current = {
        x: (e.clientX / window.innerWidth  - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', fn, { passive: true })
    return () => window.removeEventListener('mousemove', fn)
  }, [])
  return ref
}

/* ══════════════════════════════════════════════════════
   TOOLBAR + ICONS
══════════════════════════════════════════════════════ */
const TOOL_GROUPS = [
  ['⊹','⬚'],['✎','⌫'],['◉','⊕'],['✏','⌒'],['T','—'],['∿','□'],['▱','○'],['◻','⊿'],
]

function AnnotationToolbar() {
  const [activeBtn, setActiveBtn] = useState('0-0')
  return (
    <div className="annot-toolbar">
      {TOOL_GROUPS.map((group, gi) => (
        <div key={gi} className="annot-group">
          {group.map((icon, i) => {
            const key = `${gi}-${i}`
            return (
              <button
                key={i}
                className={`annot-btn${activeBtn === key ? ' annot-btn-active' : ''}`}
                onClick={() => setActiveBtn(key)}
                title={icon}
              >{icon}</button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function BottomIcons() {
  return (
    <div className="canvas-bottom-row">
      <a href="https://github.com/dharaneesh-sys" target="_blank" rel="noopener noreferrer"
        className="canvas-icon-circle" title="GitHub">⌥</a>
      <button className="canvas-icon-circle" title="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
      <button className="canvas-icon-circle canvas-icon-active" title="Annotate">✏️</button>
    </div>
  )
}

/* ══════════════════════════════════════════════════════
   MAIN HERO
══════════════════════════════════════════════════════ */
export default function Hero() {
  const parallax = useParallax()

  const leftRef  = useRef(null)
  const rightRef = useRef(null)

  useEffect(() => {
    // Skip rAF parallax loop on mobile
    const isMobile = window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window
    if (isMobile) return
    let raf
    const tick = () => {
      const { x, y } = parallax.current
      if (leftRef.current)  leftRef.current.style.transform  = `translate(${x * -14}px, ${y * -9}px)`
      if (rightRef.current) rightRef.current.style.transform = `translate(${x * 11}px, ${y * 7}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [parallax])

  return (
    <section className="hero canvas-hero" id="hero">

      <Suspense fallback={null}>
        <HeroCollage leftRef={leftRef} rightRef={rightRef} />
      </Suspense>

      {/* ── CENTER CONTENT ── */}
      <div className="canvas-center-content">
        <div className="canvas-np-pill">
          <span className="canvas-np-dot" />
          <span className="canvas-np-text">lofi hip hop radio</span>
          <span className="canvas-np-sep">—</span>
          <span className="canvas-np-sub">coding beats</span>
        </div>

        <ScrambledName text={`${portfolioData.name}.`} />
        <p className="canvas-role">Developer</p>
        <p className="canvas-verb"><em>Verb &amp; Noun</em></p>

        <p className="canvas-tagline">
          {portfolioData.tagline.split(portfolioData.taglineAccent).map((part, i) => (
            <span key={i}>
              {i > 0 && <em className="canvas-tagline-accent">{portfolioData.taglineAccent}</em>}
              {part}
            </span>
          ))}
        </p>

        <div className="canvas-meta-row">📍 {portfolioData.location}</div>

        <div className="hero-actions">
          <a href="/resume.pdf" download className="resume-btn" aria-label="Download resume">
            <span className="resume-btn-icon">↓</span>
            <span>Resume</span>
          </a>
          <a href="#connect" className="resume-btn resume-btn-outline" onClick={(e) => { e.preventDefault(); document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' }) }}>
            <span>Let's talk</span>
          </a>
        </div>

        <div className="canvas-scroll-hint">
          <span>↓</span><span>scroll to explore</span>
        </div>
      </div>

      <BottomIcons />
      <AnnotationToolbar />
    </section>
  )
}
