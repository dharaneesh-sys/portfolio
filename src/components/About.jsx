import portfolioData from '../data/portfolio.json'
import MarqueeCards from './MarqueeCards'
import { CoffeeCup } from './SideDecorations'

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

const SKILL_ICONS = {
  'Python': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M6.5 3.5c3.5 0 1.5 4.5 4.5 4.5s1 5 4 5" />
      <circle cx="6.5" cy="3.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  'JavaScript': 'JS', 'TypeScript': 'TS', 'C': 'C', 'C++': 'C++',
  'HTML/CSS': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <circle cx="10" cy="10" r="6.5" />
      <ellipse cx="10" cy="10" rx="2.8" ry="6.5" />
      <path d="M3.5 10h13" />
    </svg>
  ),
  'React': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <ellipse cx="10" cy="10" rx="7.5" ry="3.2" />
      <ellipse cx="10" cy="10" rx="7.5" ry="3.2" transform="rotate(60 10 10)" />
      <ellipse cx="10" cy="10" rx="7.5" ry="3.2" transform="rotate(120 10 10)" />
      <circle cx="10" cy="10" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  'Next.js': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M3.5 15.5L10 4.5l6.5 11z" />
      <path d="M8.2 12.5v3M8.2 12.5l3.6 2.2" />
    </svg>
  ),
  'Tailwind CSS': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M2 9q2-3.5 4 0t4 0t4 0t4 0" />
      <path d="M2 14q2-3.5 4 0t4 0t4 0t4 0" />
    </svg>
  ),
  'Node.js': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M10 2.5l6.3 3.6v7.3L10 17.2l-6.3-3.8V6.1z" />
      <circle cx="10" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  'Flask': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M8 2.5h4M8.5 2.5v4.5l-4 8.5a2 2 0 0 0 1.75 3h7.5a2 2 0 0 0 1.75 -3l-4 -8.5V2.5" />
      <path d="M5.5 14.5h9" />
    </svg>
  ),
  'PostgreSQL': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <ellipse cx="8" cy="11.5" rx="4.3" ry="4.8" />
      <circle cx="8" cy="6.8" r="2.9" />
      <path d="M8.8 9.3c1.8 1.4 2.3 4.2 1.4 7.2" />
      <circle cx="11.4" cy="7.2" r="2" />
      <circle cx="6.9" cy="6.2" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  'REST APIs': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M2.5 16a10 10 0 0 1 15 0" />
      <path d="M10 15.5V17M7 18.5h6" />
      <path d="M10 15.5L6.5 9.5" />
      <circle cx="6.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  'Git': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <circle cx="6" cy="4.5" r="1.8" />
      <circle cx="6" cy="15.5" r="1.8" />
      <circle cx="14" cy="12.5" r="1.8" />
      <path d="M6 6.3v7.4" />
      <path d="M7.7 13.7c0-3.2 2-4.3 5.5-4.6" />
    </svg>
  ),
  'Docker': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M2.5 13.5h9.5a5.5 5.5 0 0 0 -5.5 -5.5H2.5z" />
      <path d="M6.5 8c-.8-1.5-.3-2.3-1.2-3.5" />
      <path d="M12 13.5l3.5 -3.5v7l-3.5 -3.5z" />
      <circle cx="4.5" cy="10.5" r="0.7" fill="currentColor" stroke="none" />
      <path d="M4.5 13.5v1.5M7 13.5v1.5M9.5 13.5v1.5" />
    </svg>
  ),
  'Neovim': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <rect x="2" y="6" width="16" height="9" rx="1.5" />
      <path d="M5 9h2M9.5 9h2M14 9h2" />
      <path d="M5 12.5h5.5M13.5 12.5h2" />
    </svg>
  ),
  'Linux': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M5.5 12.5c0-3.6 2-5.5 4.5-5.5s4.5 1.9 4.5 5.5c0 2.2-.9 3.5-2 4h-5c-1.1-.5-2-1.8-2-4z" />
      <circle cx="10" cy="6.5" r="2.8" />
      <circle cx="8.8" cy="6" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="11.2" cy="6" r="0.55" fill="currentColor" stroke="none" />
      <path d="M9.2 7.8h1.6l-.8 1.1z" fill="currentColor" stroke="none" />
      <path d="M7.5 16.5v2M12.5 16.5v2" />
    </svg>
  ),
  'Hyprland': () => (
    <svg {...SVG_PROPS} aria-hidden="true">
      <path d="M10 2.5l7.5 7.5l-7.5 7.5l-7.5 -7.5z" />
      <path d="M10 6.5l3.5 3.5l-3.5 3.5l-3.5 -3.5z" />
    </svg>
  ),
}

/* CSS polaroid frame decoration */
function PolaroidDeco() {
  return (
    <div className="about-polaroid" aria-hidden="true">
      <div className="polaroid-frame">
        <div className="polaroid-photo">
          {/* ASCII art style code inside */}
          <div className="polaroid-code">
            <div><span className="pc-kw">const</span> me = {'{'}</div>
            <div>&nbsp;&nbsp;<span className="pc-str">"name"</span>: <span className="pc-val">"Dharaneesh"</span>,</div>
            <div>&nbsp;&nbsp;<span className="pc-str">"role"</span>: <span className="pc-val">"dev"</span></div>
            <div>{'}'}</div>
          </div>
        </div>
        <div className="polaroid-caption">circa 2025 ·</div>
      </div>
      {/* Tape strip across top */}
      <div className="polaroid-tape" />
    </div>
  )
}

/* Coffee ring stain */
function CoffeeRingDeco() {
  return (
    <div className="about-coffee-ring" aria-hidden="true">
      <div className="acr-outer" />
      <div className="acr-inner" />
    </div>
  )
}

/* Handwritten underline under bio */
function HandUnderline() {
  return (
    <svg className="about-hand-underline" width="180" height="10" viewBox="0 0 180 10" aria-hidden="true">
      <path d="M2 6 Q45 2 90 6 Q135 10 178 5"
        stroke="#A5B4FC" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

export default function About() {
  return (
    <section className="section about-section" id="about">
      <p className="section-label animate-in">About</p>

      {/* Right gutter: coffee cup */}
      <div className="gutter-deco gutter-right" style={{ top: '4rem' }}>
        <CoffeeCup />
      </div>

      {/* Polaroid floats top-right */}
      <PolaroidDeco />

      {/* Bio */}
      <div className="about-bio-wrap animate-in animate-in-d1">
        <p className="about-bio">{portfolioData.bio}</p>
        <HandUnderline />
        <a
          className="about-cta"
          href={`https://github.com/${portfolioData.githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          See the code <span>↗</span>
        </a>
      </div>

      {/* Philosophy pull quote */}
      <div className="about-philosophy-strip animate-in animate-in-d2">
        <span className="about-philosophy-q">"</span>
        <span className="about-philosophy-text">{portfolioData.philosophy}</span>
        <span className="about-philosophy-q">"</span>
      </div>

      {/* Coffee ring near skills */}
      <CoffeeRingDeco />

      {/* Skills */}
      <div className="about-skills-section animate-in animate-in-d3">
        <p className="about-skills-label">Stack</p>
        <div className="about-skills-grid">
          {portfolioData.skills.map((group, i) => (
            <div key={i} className="about-skill-group">
              <h3 className="about-skill-cat">{group.category}</h3>
              <div className="about-skill-items">
                {group.items.map((skill, j) => {
                  const SkillIcon = SKILL_ICONS[skill]
                  return (
                    <span key={j} className="about-skill-pill">
                      <span className="about-skill-icon">
                        {typeof SkillIcon === 'string' ? SkillIcon : SkillIcon ? <SkillIcon /> : skill[0]}
                      </span>
                      {skill}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <MarqueeCards />
    </section>
  )
}
