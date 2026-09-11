import { useEffect, useState, type CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import {
  SiCplusplus,
  SiDart,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHuggingface,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTypescript,
} from 'react-icons/si'
import { FiDownload } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa'

type Project = {
  title: string
  subtitle: string
  description: string
  tech: string[]
  url: string
}

type JourneyItem = {
  title: string
  year?: string
  subtitle?: string
  imageData: string
  imagePosition?: string
}

type StackItem = {
  name: string
  icon: IconType
  color: string
}

const projects: Project[] = [
  {
    title: 'ApuLab Station',
    subtitle: '3D Engineering Learning Game',
    description:
      'Interactive engineering learning experience built around electronics, measurement, robotics, and programming challenges.',
    tech: ['TypeScript', 'Three.js', 'Supabase'],
    url: 'https://github.com/Kas01000101/ApuLabStationGame',
  },
  {
    title: 'Olli',
    subtitle: 'Local-First AI Learning Workspace',
    description:
      'Local-first AI workspace for recording classes, transcribing audio in-browser with Whisper, organizing transcripts, and using optional Gemini-powered summaries and transcript-grounded chat.',
    tech: ['React', 'TypeScript', 'Whisper'],
    url: 'https://github.com/Kas01000101/Olli',
  },
  {
    title: 'EcoGrid',
    subtitle: 'Hydroponic Greenhouse IoT Platform',
    description:
      'A mobile and IoT platform for monitoring greenhouse conditions through sensors, historical data, and image capture.',
    tech: ['Flutter', 'ESP32', 'IoT'],
    url: 'https://github.com/Kas01000101/EcoGridV2.1',
  },
]

const journeyItems: JourneyItem[] = [
  {
    title: 'Hult Prize UNMSM',
    year: '2026',
    imageData: '/images/hult-prize-hq.b64.txt',
    imagePosition: 'center',
  },
  {
    title: 'IoT Greenhouse',
    imageData: '/images/iot-greenhouse-hq.b64.txt',
    imagePosition: 'center',
  },
  {
    title: '1st Hackathon WIE Next Gen Innovators — WIE Peru',
    year: '2025',
    imageData: '/images/wie-nextgen-hq.b64.txt',
    imagePosition: 'center',
  },
  {
    title: '1st STEM Christmas Fest',
    subtitle: 'Peruvians in STEM',
    year: '2025',
    imageData: '/images/stem-christmas-hq.b64.txt',
    imagePosition: 'center',
  },
]

const stack: StackItem[] = [
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'C++', icon: SiCplusplus, color: '#00599C' },
  { name: 'Dart', icon: SiDart, color: '#0175C2' },
  { name: 'React', icon: SiReact, color: '#149ECA' },
  { name: 'Express', icon: SiExpress, color: '#202124' },
  { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
  { name: 'Flutter', icon: SiFlutter, color: '#02569B' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Supabase', icon: SiSupabase, color: '#3FCF8E' },
  { name: 'Git/GitHub', icon: SiGit, color: '#F05032' },
  { name: 'Hugging Face', icon: SiHuggingface, color: '#FFD21E' },
]

const communities = [
  'REWRITING THE CODE',
  'LATINAS IN TECH',
  'WOMEN IN COMPUTING',
  'MENTORING IN COMPUTING',
]

function Base64Image({
  source,
  alt,
  className,
  style,
}: {
  source: string
  alt: string
  className?: string
  style?: CSSProperties
}) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    let cancelled = false

    fetch(source, { cache: 'force-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`Image data failed: ${source}`)
        return response.text()
      })
      .then((base64) => {
        if (!cancelled) setSrc(`data:image/webp;base64,${base64.trim()}`)
      })
      .catch(() => {
        if (!cancelled) setSrc('')
      })

    return () => {
      cancelled = true
    }
  }, [source])

  if (!src) {
    return <div className={`${className ?? ''} journey-photo-loading`} role="img" aria-label={alt} />
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="eager"
      decoding="async"
    />
  )
}

function Header() {
  const links = [
    ['HOME', '#home'],
    ['PROJECTS', '#projects'],
    ['RESEARCH', '#research'],
    ['JOURNEY', '#journey'],
  ]

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        {links.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

function AwardRow({ rank, event }: { rank: string; event: string }) {
  return (
    <div className="award-row">
      <strong>{rank}</strong>
      <span aria-hidden="true">—</span>
      <span>{event}</span>
    </div>
  )
}

function Hero() {
  return (
    <section id="home" className="section-shell hero-section">
      <div className="hero-grid">
        <article className="paper-card profile-panel">
          <div className="profile-layout">
            <div className="profile-photo-wrap">
              <span className="tape" aria-hidden="true" />
              <img
                src="/images/profile-photo.webp"
                alt="Portrait of Carla Acha"
                className="profile-photo profile-photo-image"
                decoding="async"
              />
            </div>

            <div className="profile-copy">
              <p className="eyebrow">HELLO, I&apos;M</p>
              <h1>Carla Acha</h1>
              <p className="role-pill">AI ENGINEERING + ROBOTICS + RESEARCH</p>
              <p className="student-line">Systems Engineering Student @ UPC</p>
              <p className="profile-bio">
                I build intelligent systems, interactive tools, and research-driven technology at the intersection of AI, robotics, and engineering.
              </p>

              <div className="hero-actions">
                <a
                  href="https://www.linkedin.com/in/carla-acha-419aa9335/"
                  className="social-button"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/Kas01000101"
                  className="social-button"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SiGithub />
                </a>
                <a href="mailto:carla.achainga@gmail.com" className="contact-button">CONTACT</a>
                <a href="/Carla_Acha_CV.pdf" download className="resume-button">
                  <FiDownload aria-hidden="true" />
                  <span>RESUME</span>
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="paper-card highlights-panel">
          <h2 className="panel-heading">HIGHLIGHTS</h2>
          <div className="highlight-mentor">
            <p className="date-label">FEB — MAY 2026</p>
            <h3>STEM Mentor</h3>
            <p className="item-title">Future STEAM Leaders Summer Camp 2026</p>
            <p className="item-meta">Digital Women — Women&apos;s Community</p>
            <p className="mentor-copy">
              Mentored 15+ students through hands-on workshops in AI, no-code, chatbot creation, and digital prototyping.
            </p>
          </div>

          <div className="highlights-divider" />

          <div className="awards-group">
            <p className="date-label award-year">2025</p>
            <AwardRow rank="1st Place" event="ENEISOFT Hackathon" />
            <AwardRow rank="2nd Place" event="Think AI, Build Secure" />
            <AwardRow rank="2nd Place" event="Infortelgraf Peru Virtual Ideathon" />
            <AwardRow rank="Finalist" event="IEEE Region 9 Entrepreneurship Ambassadors’ Program" />
            <AwardRow rank="Finalist" event="Smart City Pitch Competition — 1551 UNMSM" />
            <AwardRow rank="Semi-Finalist" event="I Hackathon WIE Next Gen Innovators" />
          </div>
        </article>

        <article className="paper-card right-panel">
          <section className="programs-section">
            <h2 className="panel-heading">PROGRAMS</h2>
            <p className="date-label programs-year">2026</p>
            <div className="program-item">
              <h3>Aspire Leaders Program — Cohort 2</h3>
              <p>Aspire Institute</p>
            </div>
            <div className="program-item">
              <h3>ONU - UNI</h3>
              <p>3rd Cohort</p>
            </div>
          </section>

          <div className="right-divider" />

          <section className="tech-section">
            <h2 className="panel-heading">TECH STACK</h2>
            <div className="tech-grid">
              {stack.map(({ name, icon: Icon, color }) => (
                <div className="tech-item" key={name}>
                  <span className="tech-icon-shell"><Icon style={{ color }} aria-hidden="true" /></span>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </section>
  )
}

function CommunitiesMarquee() {
  const repeated = [...communities, ...communities, ...communities]
  return (
    <div className="communities-marquee" aria-label="Communities">
      <div className="communities-track">
        {repeated.map((community, index) => (
          <span className="community-unit" key={`${community}-${index}`}>
            <span>{community}</span>
            <span className="community-star" aria-hidden="true">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <div className="section-heading">
      <div className="section-number">{number}</div>
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="section-shell content-section">
      <SectionHeading number="01" title="PROJECTS" subtitle="Building technology from ideas to working systems." />
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrap">
              <div className={`project-visual project-visual-${index + 1}`} aria-hidden="true"><span>{project.title}</span></div>
              <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <a href={project.url} className="project-link" target="_blank" rel="noreferrer">VIEW PROJECT ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Research() {
  return (
    <section id="research" className="section-shell content-section">
      <SectionHeading
        number="02"
        title="RESEARCH"
        subtitle="Researching how technology can support learning and human-centered engineering."
      />
      <article className="paper-card research-card">
        <div className="research-paper-image research-placeholder" aria-hidden="true">
          <span>IAC 2026</span>
          <small>PAPER PREVIEW</small>
        </div>
        <div className="research-copy">
          <span className="accepted-badge">ACCEPTED · IAC 2026</span>
          <h3>Gamified Space Education to Foster Early STEM Engagement in Girls: The ApuLab Educational Game</h3>
          <p className="research-meta">Co-author · Accepted Paper</p>
          <p className="research-details">
            77th International Astronautical Congress · IAF Space Education and Outreach Symposium · Paper ID: 117269
          </p>
          <a href="#" className="research-button">READ PAPER ↗</a>
        </div>
        <div className="research-feature-image research-feature-placeholder" aria-hidden="true"><span>RESEARCH VISUAL</span></div>
      </article>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="section-shell content-section journey-section">
      <SectionHeading number="03" title="JOURNEY" subtitle="Events, programs, communities, and moments along the way." />
      <div className="journey-grid journey-grid-static">
        {journeyItems.map((item) => (
          <figure className="journey-card" key={item.title}>
            <Base64Image
              className="journey-photo"
              source={item.imageData}
              alt={`${item.title} event photo`}
              style={{ objectPosition: item.imagePosition ?? 'center' }}
            />
            <figcaption>
              <strong>{item.title}</strong>
              {item.subtitle && <span className="journey-subtitle">{item.subtitle}</span>}
              {item.year && <span>{item.year}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return <footer className="section-shell site-footer">© 2026 · Designed &amp; built by Carla Acha</footer>
}

export default function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <Hero />
        <CommunitiesMarquee />
        <Projects />
        <Research />
        <Journey />
      </main>
      <Footer />
    </div>
  )
}
