import { useEffect, useRef, useState, type MouseEvent } from 'react'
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
import { FiDownload, FiPlay, FiX } from 'react-icons/fi'
import { FaLinkedin } from 'react-icons/fa'

type Project = {
  title: string
  subtitle: string
  description: string
  tech: string[]
  url: string
  image?: string
  imageAlt?: string
}

type JourneyItem = {
  title: string
  year?: string
  subtitle?: string
  image: string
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
    image: '/images/project-apulab-station-hd.webp',
    imageAlt: 'ApuLab Station game menu screen',
  },
  {
    title: 'Olli',
    subtitle: 'Local-First AI Learning Workspace',
    description:
      'Local-first AI workspace for recording classes, transcribing audio in-browser with Whisper, organizing transcripts, and using optional Gemini-powered summaries and transcript-grounded chat.',
    tech: ['React', 'TypeScript', 'Whisper'],
    url: 'https://github.com/Kas01000101/Olli',
    image: '/images/project-olli.webp',
    imageAlt: 'Olli local workspace sign-in screen',
  },
  {
    title: 'EcoGrid',
    subtitle: 'Hydroponic Greenhouse IoT Platform',
    description:
      'A mobile and IoT platform for monitoring greenhouse conditions through sensors, historical data, and image capture.',
    tech: ['Flutter', 'ESP32', 'IoT'],
    url: 'https://github.com/Kas01000101/EcoGridV2.1',
    image: '/images/project-ecogrid-green-login.webp',
    imageAlt: 'EcoGrid login screen and greenhouse system',
  },
]

const journeyItems: JourneyItem[] = [
  {
    title: 'Hult Prize UNMSM',
    year: '2026',
    image: '/images/journey-hult-prize-new.webp',
    imagePosition: 'center 48%',
  },
  {
    title: 'ApuLab Field Study',
    subtitle: 'School-based STEM learning experience',
    year: '2026',
    image: '/images/journey-apulab-classroom.webp',
    imagePosition: 'center',
  },
  {
    title: 'IoT Greenhouse',
    year: '2026',
    image: '/images/journey-iot-greenhouse.webp',
    imagePosition: 'center',
  },
  {
    title: 'WIE NextGen Innovators',
    subtitle: '1st Hackathon - WIE Peru',
    year: '2025',
    image: '/images/journey-wie-nextgen.webp',
    imagePosition: 'center',
  },
  {
    title: '1st STEM Christmas Fest',
    subtitle: 'Peruvians in STEM',
    year: '2025',
    image: '/images/journey-stem-christmas.webp',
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

const sectionRoutes = [
  { label: 'HOME', path: '/Home', sectionId: 'home' },
  { label: 'PROJECTS', path: '/Projects', sectionId: 'projects' },
  { label: 'RESEARCH', path: '/Research', sectionId: 'research' },
  { label: 'JOURNEY', path: '/Journey', sectionId: 'journey' },
]

const getSectionRoute = (path: string) =>
  sectionRoutes.find((route) => route.path.toLowerCase() === path.toLowerCase())

const getSectionRouteById = (sectionId: string) =>
  sectionRoutes.find((route) => route.sectionId === sectionId)

const scrollToSection = (sectionId: string, behavior: ScrollBehavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') => {
  document.getElementById(sectionId)?.scrollIntoView({ behavior, block: 'start' })
}

function Header() {
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, path: string, sectionId: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    scrollToSection(sectionId)
    window.history.pushState(null, '', path)
  }

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        {sectionRoutes.map(({ label, path, sectionId }) => (
          <a key={label} href={path} onClick={(event) => handleSectionClick(event, path, sectionId)}>
            {label}
          </a>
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
                alt="Portrait of Carla del Rosario Acha"
                className="profile-photo profile-photo-image"
                fetchPriority="high"
                decoding="async"
              />
            </div>

            <div className="profile-copy">
              <p className="eyebrow">HELLO, I&apos;M</p>
              <h1>Carla del Rosario Acha</h1>
              <p className="role-pill">AI ENGINEERING + ROBOTICS + RESEARCH</p>
              <p className="student-line">Systems Engineering Student @ UPC</p>
              <p className="profile-bio">
                I build AI-driven systems, intelligent software, and robotics solutions that move from research and experimentation to real-world implementation.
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
                <a href="mailto:carlaacha.iii@gmail.com" className="contact-button">CONTACT</a>
                <a
                  href="https://drive.google.com/file/d/1ORVOsF6phy5wem-DqvDmjezC22Y-xJpJ/view?usp=sharing"
                  className="resume-button"
                  target="_blank"
                  rel="noreferrer"
                >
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
              Mentored 10+ students through hands-on workshops in AI, no-code, chatbot creation, and digital prototyping.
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
              <h3>UNI-ONU Leadership Academy</h3>
              <p>3rd Cohort, Sesquicentennial Edition · 2026-2027</p>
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
  const [videoOpen, setVideoOpen] = useState(false)
  const videoDialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (!videoOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    videoDialog.current?.showModal()
    return () => { document.body.style.overflow = previousOverflow }
  }, [videoOpen])
  return (
    <section id="projects" className="section-shell content-section">
      <SectionHeading number="01" title="PROJECTS" subtitle="Building technology from ideas to working systems." />
      <dialog className="project-video-dialog" ref={videoDialog} aria-labelledby="apulab-video-title"
        onClose={() => setVideoOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) videoDialog.current?.close() }}>
        <div className="project-video-heading">
          <h3 id="apulab-video-title">ApuLab Station — Demo</h3>
          <button type="button" className="video-close" aria-label="Close video" onClick={() => videoDialog.current?.close()}><FiX aria-hidden="true" /></button>
        </div>
        {videoOpen && <video controls playsInline preload="metadata" aria-label="ApuLab Station demo video">
          <source src="/videos/apulab-demo.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>}
      </dialog>
      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrap">
              {project.image ? (
                <img
                  className="project-image"
                  src={project.image}
                  alt={project.imageAlt ?? `${project.title} preview`}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className={`project-visual project-visual-${index + 1}`} aria-hidden="true"><span>{project.title}</span></div>
              )}
              {project.title === 'ApuLab Station' && <button type="button" className="project-video-button" aria-label="Watch ApuLab Station video" onClick={() => setVideoOpen(true)}><FiPlay aria-hidden="true" /><span>Watch demo</span></button>}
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
  const paperUrl = '/papers/IAC-2026-ApuLab.pdf'
  return (
    <section id="research" className="section-shell content-section">
      <SectionHeading
        number="02"
        title="RESEARCH"
        subtitle="Researching how technology can support learning and human-centered engineering."
      />
      <article className="paper-card research-card">
        <a
          className="research-paper-cover"
          href={paperUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Read the complete ApuLab IAC 2026 research paper (17-page PDF)"
        >
          <img src="/images/research-apulab-paper-cover.webp" alt="First page of the ApuLab IAC 2026 research paper" loading="lazy" decoding="async" />
          <span className="research-cover-caption">VIEW DOCUMENT <span aria-hidden="true">↗</span></span>
        </a>
        <div className="research-copy">
          <div className="research-heading-meta">
            <span className="accepted-badge">ACCEPTED · IAC 2026</span>
            <span className="research-format">RESEARCH PAPER <span aria-hidden="true">·</span> 17 PAGES</span>
          </div>
          <h3>Gamified Space Education to Foster Early STEM Engagement in Girls: The ApuLab Educational Game</h3>
          <p className="research-authors">Penelope Alaska Berlanga Yriarte <span aria-hidden="true">·</span> Carla del Rosario Acha Inga</p>
          <p className="research-details">77th International Astronautical Congress · IAF Space Education and Outreach Symposium · Paper ID: 117269</p>
          <p className="research-summary">A six-level educational game evaluated in a field study with 81 girls, examining STEM motivation alongside player experience and gameplay behaviour.</p>
          <div className="research-bottom">
            <div className="research-tags" aria-label="Research topics">
              <span>SPACE EDUCATION</span>
              <span>GIRLS IN STEM</span>
              <span>GAME-BASED LEARNING</span>
            </div>
            <a href={paperUrl} className="research-button" target="_blank" rel="noopener noreferrer" aria-label="Read the complete ApuLab research paper">
              READ FULL PAPER <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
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
            <img
              className="journey-photo"
              src={item.image}
              alt={`${item.title} event photo`}
              loading="lazy"
              decoding="async"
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
  return <footer className="section-shell site-footer">© 2026 · Designed &amp; built by Carla del Rosario Acha</footer>
}

export default function App() {
  useEffect(() => {
    const syncSectionFromPath = () => {
      const route = getSectionRoute(window.location.pathname)

      if (route) {
        window.requestAnimationFrame(() => scrollToSection(route.sectionId, 'auto'))
        return
      }

      const hashSectionId = window.location.hash.slice(1)
      const hashRoute = getSectionRouteById(hashSectionId)
      if (!hashRoute) return

      window.requestAnimationFrame(() => {
        scrollToSection(hashRoute.sectionId, 'auto')
        window.history.replaceState(null, '', hashRoute.path)
      })
    }

    syncSectionFromPath()
    window.addEventListener('popstate', syncSectionFromPath)

    return () => window.removeEventListener('popstate', syncSectionFromPath)
  }, [])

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
