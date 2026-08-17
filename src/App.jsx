import { lazy, Suspense, useEffect, useRef } from 'react'
import Hero from './components/Hero'
import ScrollStepper from './components/ScrollStepper'
import CustomCursor from './components/CustomCursor'

/* Below-fold sections are code-split so the initial render only mounts the
   hero — faster first paint / less main-thread work on slow devices. */
const BeliefCarousel = lazy(() => import('./components/BeliefCarousel'))
const Currently = lazy(() => import('./components/Currently'))
const ByTheNumbers = lazy(() => import('./components/ByTheNumbers'))
const Projects = lazy(() => import('./components/Projects'))
const Philosophy = lazy(() => import('./components/Philosophy'))
const About = lazy(() => import('./components/About'))
const WhatILookFor = lazy(() => import('./components/WhatILookFor'))
const Connect = lazy(() => import('./components/Connect'))

/* ── Scroll-progress bar at the very top ── */
function ScrollProgress() {
  const barRef = useRef(null)
  useEffect(() => {
    const fn = () => {
      const total = document.body.scrollHeight - window.innerHeight
      const pct   = total > 0 ? (window.scrollY / total) * 100 : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct / 100})`
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return <div ref={barRef} className="scroll-progress-bar" aria-hidden="true" />
}

/* ── Intersection-observer scroll reveal ── */
function useScrollReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible')
            io.unobserve(entry.target)   // fire once
          }
        })
      },
      { threshold: 0.12 }
    )
    document.querySelectorAll('.sr').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  useScrollReveal()

  return (
    <>
      {/* Global overlays (outside .page so they're always fixed/full-screen) */}
      <CustomCursor />
      <ScrollProgress />

      <main className="page" id="main-content">
        <ScrollStepper />
        <Hero />
        <Suspense fallback={null}>
          <hr className="section-sep" />
          <BeliefCarousel />
          <hr className="section-sep" />
          <Currently />
          <hr className="section-sep" />
          <ByTheNumbers />
          <hr className="section-sep" />
          <Projects />
          <hr className="section-sep" />
          <Philosophy />
          <hr className="section-sep" />
          <About />
          <hr className="section-sep" />
          <WhatILookFor />
          <hr className="section-sep" />
          <Connect />
        </Suspense>
      </main>
    </>
  )
}
