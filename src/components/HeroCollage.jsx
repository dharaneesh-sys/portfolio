import { useEffect, useRef, useState } from 'react'
import portfolioData from '../data/portfolio.json'

/* Decorative hero collage (aria-hidden). Split into its own lazy chunk so the
   initial render only mounts the hero's center content — faster first paint. */

function OpenBook() {
  return (
    <div className="open-book hov-book">
      <div className="book-left-page" />
      <div className="book-spine" />
      <div className="book-right-page" />
      <div className="book-lines left">
        {[...Array(6)].map((_, i) => <div key={i} className="book-line" />)}
      </div>
      <div className="book-lines right">
        {[...Array(6)].map((_, i) => <div key={i} className="book-line" />)}
      </div>
    </div>
  )
}

function DomeLamp() {
  return (
    <div className="dome-lamp hov-lamp">
      <div className="lamp-glow-ring" aria-hidden="true" />
      <div className="lamp-dome" />
      <div className="lamp-stem" />
      <div className="lamp-foot" />
    </div>
  )
}

function NewspaperClipping() {
  return (
    <div className="news-clip hov-newsclip" style={{ left: '22%', top: '9%', transform: 'rotate(-5deg)' }}>
      <div className="news-paperclip" />
      <p className="news-eyebrow">from natural affinity, or</p>
      <p className="news-eyebrow">sympathy and manifesting</p>
      <p className="news-headline">Build.</p>
      <p className="news-body">Events and fo...ons</p>
    </div>
  )
}

function FilmCanister() {
  return (
    <div className="film-canister-wrap hov-canister">
      <div className="film-top-cap" />
      <div className="film-body-wrap">
        <div className="film-label-block">
          <span className="film-brand">FILM</span>
          <span className="film-model">400 ISO</span>
        </div>
      </div>
      <div className="film-bottom-cap" />
    </div>
  )
}

function BicLighter() {
  return (
    <div className="lighter-wrap hov-lighter">
      <div className="lighter-flame" aria-hidden="true">
        <div className="lighter-flame-core" />
        <div className="lighter-flame-outer" />
      </div>
      <div className="lighter-metal" />
      <div className="lighter-body"><div className="lighter-graphic">{'< >'}</div></div>
      <div className="lighter-base" />
    </div>
  )
}

function CreamTube() {
  return (
    <div className="tube-wrap hov-tube">
      <div className="tube-cap" />
      <div className="tube-body"><div className="tube-logo">🐧</div></div>
      <div className="tube-crimp" />
    </div>
  )
}

function CableCoil() {
  return (
    <div className="cable-coil-wrap hov-cable">
      <svg width="90" height="55" viewBox="0 0 90 55" fill="none">
        <path d="M6 42 Q18 12 34 28 Q50 44 66 22 Q78 8 84 16"
          stroke="#A09890" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M6 46 Q18 16 34 32 Q50 48 66 26 Q78 12 84 20"
          stroke="#B8B0A8" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.4" />
        <circle cx="6"  cy="44" r="4" fill="#8B8078" opacity="0.55" />
        <circle cx="84" cy="18" r="4" fill="#8B8078" opacity="0.55" />
      </svg>
    </div>
  )
}

function CoffeeRingLeft() {
  return (
    <div className="coffee-ring-l hov-coffeering" />
  )
}

function VinylMusicCard() {
  const [progress, setProgress] = useState(36)
  const [hovered, setHovered] = useState(false)
  const cardRef = useRef(null)
  const isVisible = useRef(true)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      isVisible.current = entry.isIntersecting
    }, { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const t = setInterval(() => {
      if (!isVisible.current) return
      setProgress(p => (p >= 100 ? 0 : p + (hovered ? 1.2 : 0.4)))
    }, 400)
    return () => clearInterval(t)
  }, [hovered])

  const elapsed = Math.floor((progress / 100) * 212)
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  return (
    <div
      ref={cardRef}
      className="vinyl-music-card hov-vinyl"
      style={{ right: '10%', top: '4%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="vmc-disc-wrap">
        <div className={`vmc-disc vmc-disc-spin${hovered ? ' vmc-disc-fast' : ''}`}>
          <div className="vmc-disc-hole" />
        </div>
      </div>
      <div className="vmc-info">
        <div className="vmc-artist">Souleance</div>
        <div className="vmc-track">Jazz et thé vert</div>
        <div className="vmc-bar-row">
          <span className="vmc-time">{fmt(elapsed)}</span>
          <div className="vmc-bar">
            <div className="vmc-fill" style={{ width: `${progress}%` }}>
              <div className="vmc-dot" />
            </div>
          </div>
          <span className="vmc-time">3:32</span>
        </div>
      </div>
    </div>
  )
}

function GelPenRight() {
  return (
    <div className="gel-pen-r-wrap hov-gelpen">
      <div className="gel-pen-right" />
    </div>
  )
}

function CoffeeRing() {
  return <div className="coffee-ring-r hov-coffeering" />
}

function CursorIcon() {
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 600)
  }

  return (
    <div
      className={`cursor-icon-wrap hov-cursor${clicked ? ' cursor-clicked' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      title="click me!"
    >
      <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
        <path d="M2 2 L2 20 L7 15 L12.5 24 L15 22.8 L9.5 13.8 L18 13.8 Z"
          fill="#D4608A" stroke="#D4608A" strokeWidth="0.5" strokeLinejoin="round" />
      </svg>
      <span className="cursor-click-label">click!</span>
    </div>
  )
}

function MacFolder() {
  return (
    <div className="mac-folder-wrap hov-folder">
      <div className="mac-folder-tab" />
      <div className="mac-folder-body">
        <span className="mac-folder-label">Final_Final_Final</span>
      </div>
    </div>
  )
}

function AirDropCard() {
  const [dismissed, setDismissed] = useState(false)
  const [accepted,  setAccepted]  = useState(false)
  if (dismissed) return null

  const handleAccept = () => {
    setAccepted(true)
    setTimeout(() => {
      document.getElementById('connect')?.scrollIntoView({ behavior: 'smooth' })
      setDismissed(true)
    }, 650)
  }

  return (
    <div
      className={`airdrop-ios-card hov-airdrop${accepted ? ' airdrop-ios-accept' : ''}`}
      style={{ right: '22%', top: '64%', transform: 'rotate(-1deg)' }}
    >
      <p className="ios-ad-header">AirDrop</p>
      <p className="ios-ad-body">{portfolioData.name} would like to share a photo</p>
      <div className="ios-ad-thumb" />
      <div className="ios-ad-btns">
        <button className="ios-ad-btn ios-decline" onClick={() => setDismissed(true)}>Decline</button>
        <button className="ios-ad-btn ios-accept"  onClick={handleAccept}>Accept</button>
      </div>
    </div>
  )
}

export default function HeroCollage({ leftRef, rightRef }) {
  return (
    <>
      <div ref={leftRef} className="canvas-left-zone" aria-hidden="true">
        <OpenBook />
        <DomeLamp />
        <NewspaperClipping />
        <CableCoil />
        <FilmCanister />
        <BicLighter />
        <CreamTube />
        <CoffeeRingLeft />
      </div>

      <div ref={rightRef} className="canvas-right-zone">
        <VinylMusicCard />
        <GelPenRight />
        <CursorIcon />
        <CoffeeRing />
        <AirDropCard />
        <MacFolder />
      </div>
    </>
  )
}