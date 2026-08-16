import portfolioData from '../data/portfolio.json'

const REPEAT_COUNT = 8

const SVG_PROPS = {
  viewBox: '0 0 20 20',
  width: '1em',
  height: '1em',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const PERSONALITY_ICONS = {
  developer: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <rect x="2.5" y="4" width="15" height="10" rx="1.5" />
      <path d="M2 17.5h16" />
      <path d="M6 6.5h4M6 9h8" />
    </svg>
  ),
  linux: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M5.5 12.5c0-3.6 2-5.5 4.5-5.5s4.5 1.9 4.5 5.5c0 2.2-.9 3.5-2 4h-5c-1.1-.5-2-1.8-2-4z" />
      <circle cx="10" cy="6.5" r="2.8" />
      <circle cx="8.8" cy="6" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="11.2" cy="6" r="0.55" fill="currentColor" stroke="none" />
      <path d="M9.2 7.8h1.6l-.8 1.1z" fill="currentColor" stroke="none" />
      <path d="M7.5 16.5v2M12.5 16.5v2" />
    </svg>
  ),
  neovim: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <rect x="2" y="6" width="16" height="9" rx="1.5" />
      <path d="M5 9h2M9.5 9h2M14 9h2" />
      <path d="M5 12.5h5.5M13.5 12.5h2" />
    </svg>
  ),
  hyprland: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <rect x="2.5" y="3" width="15" height="10.5" rx="1.5" />
      <path d="M8 17.5h4M10 13.5v4" />
    </svg>
  ),
  opensource: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M5.5 9.5V7a4.5 4.5 0 0 1 9 0v2.5" />
      <rect x="3.5" y="9.5" width="13" height="7" rx="1.5" />
      <circle cx="10" cy="12.5" r="1" fill="currentColor" stroke="none" />
      <path d="M10 13.5v1.8" />
    </svg>
  ),
  tea: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M4.5 7.5h9v3.5a4.5 4.5 0 0 1 -9 0z" />
      <path d="M13.5 8.5h1a2.5 2.5 0 0 1 0 5h-1" />
      <path d="M6.5 5c.5-.8-.5-1.2 0-2M9.5 5c.5-.8-.5-1.2 0-2" />
    </svg>
  ),
  owl: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M4.5 8.5C4.5 4.5 7 2.5 10 2.5s5.5 2 5.5 6V12a3.5 3.5 0 0 1 -3.5 3.5H8A3.5 3.5 0 0 1 4.5 12z" />
      <circle cx="7.5" cy="9" r="1.8" />
      <circle cx="12.5" cy="9" r="1.8" />
      <circle cx="7.5" cy="9" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12.5" cy="9" r="0.6" fill="currentColor" stroke="none" />
      <path d="M9 12l1 1.2L11 12z" fill="currentColor" stroke="none" />
    </svg>
  ),
  keyboard: () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <rect x="2.5" y="3.5" width="15" height="13" rx="1.5" />
      <path d="M6.25 3.5v13M10 3.5v13M13.75 3.5v13" />
      <path d="M4.4 3.5h1.3v5.5h-1.3zM8.15 3.5h1.3v5.5h-1.3zM11.9 3.5h1.3v5.5h-1.3z" fill="currentColor" stroke="none" />
    </svg>
  ),
}

function PersonalityCard({ item, key }) {
  const PersonalityIcon = PERSONALITY_ICONS[item.icon]
  return (
    <span key={key} className="marquee-card">
      <span className="marquee-card-emoji">
        {PersonalityIcon ? <PersonalityIcon /> : null}
      </span>
      {item.label}
    </span>
  )
}

export default function MarqueeCards() {
  const { personality } = portfolioData
  const items = Array.from({ length: REPEAT_COUNT }, () => personality).flat()

  return (
    <div className="marquee-section">
      <p className="marquee-label">What's my deal?</p>
      <div className="marquee-container">
        <div className="marquee-track">
          {items.map((item, i) => <PersonalityCard key={i} item={item} />)}
        </div>
        <div className="marquee-track">
          {items.map((item, i) => <PersonalityCard key={`clone-${i}`} item={item} />)}
        </div>
      </div>
    </div>
  )
}