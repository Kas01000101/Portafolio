import { useEffect, useMemo, useState } from 'react'
import type { IconType } from 'react-icons'
import {
  SiCplusplus,
  SiDart,
  SiExpress,
  SiFastapi,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGooglecloud,
  SiLinkedin,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSupabase,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import { FiDownload } from 'react-icons/fi'

type Project = {
  title: string
  subtitle: string
  description: string
  tech: string[]
}

type JourneyItem = {
  title: string
  year: string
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
  },
  {
    title: 'Olli',
    subtitle: 'Local-First AI Workspace',
    description:
      'A local-first workspace for recording classes, transcribing audio, organizing notes, and generating AI-assisted summaries.',
    tech: ['React', 'TypeScript', 'SQLite'],
  },
  {
    title: 'EcoGrid',
    subtitle: 'Hydroponic Greenhouse IoT Platform',
    description:
      'A mobile and IoT platform for monitoring greenhouse conditions through sensors, historical data, and image capture.',
    tech: ['Flutter', 'ESP32', 'IoT'],
  },
]

const journeyItems: JourneyItem[] = [
  { title: 'Microsoft Student Ambassador', year: '2026' },
  { title: 'Futuras Líderes STEAM Summer Camp', year: '2026' },
  { title: 'Academia de Líderes ONU–UNI', year: '2026' },
  { title: 'IEEE RAS UTEC', year: '2026' },
  { title: 'Hackathon del ENEISOFT', year: '2025' },
  { title: 'Women in Computing', year: '2026' },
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
  { name: 'Google Cloud', icon: SiGooglecloud, color: '#4285F4' },
  { name: 'Git/GitHub', icon: SiGit, color: '#F05032' },
  { name: 'Vite', icon: SiVite, color: '#646CFF' },
]

const communities = [
  'REWRITING THE CODE',
  'LATINAS IN TECH',
  'WOMEN IN COMPUTING',
  'MENTORING IN COMPUTING',
]

function MicrosoftMark() {
  return (
    <span className="microsoft-mark" aria-hidden="true">
      <span className="ms-red" />
      <span className="ms-green" />
      <span className="ms-blue" />
      <span className="ms-yellow" />
    </span>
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
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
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
              <div
                className="profile-photo profile-photo-placeholder"
                role="img"
                aria-label="Profile placeholder — replace with Carla Acha's photo"
              >
                <span>PROFILE PHOTO</span>
              </div>
              <div className="msa-badge">
                <MicrosoftMark />
                <span>Microsoft Student Ambassador</span>
              </div>
            </div>

            <div className="profile-copy">
              <p className="eyebrow">HELLO, I&apos;M</p>
              <h1>Carla Acha</h1>
              <p className="role-pill">AI ENGINEERING + ROBOTICS + RESEARCH</p>
              <p className="student-line">Systems Engineering Student @ UPC</p>
              <p className="profile-bio">
                I build intelligent systems, interactive tools, and research-driven
                technology at the intersection of AI, robotics, and engineering.
              </p>

              <div className="hero-actions">
                <a
                  href="https://www.linkedin.com/in/replace-with-profile"
                  className="social-button"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SiLinkedin />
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
                <a href="mailto:replace-with-email@example.com" className="contact-button">
                  CONTACT
                </a>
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
            <p className="item-title">Futuras Líderes STEAM Summer Camp 2026</p>
            <p className="item-meta">Mujeres Digitales — Women&apos;s Community</p>
            <p className="mentor-copy">
              Mentored 100+ students through hands-on workshops in AI, no-code,
              chatbot creation, and digital prototyping.
            </p>
          </div>

          <div className="highlights-divider" />

          <div className="awards-group">
            <p className="date-label">2026</p>
            <div className="highlight-item">
              <h3>Semi-Finalist</h3>
              <p>Hult Prize at UNMSM</p>
            </div>
          </div>

          <div className="awards-group">
            <p className="date-label">2025</p>
            <div className="highlight-item">
              <h3>1st Place</h3>
              <p>Hackathon del ENEISOFT</p>
            </div>
            <div className="highlight-item">
              <h3>2nd Place</h3>
              <p>Think AI, Build Secure</p>
            </div>
            <div className="highlight-item">
              <h3>2nd Place</h3>
              <p>Infortelgraf Peru Virtual Ideathon</p>
            </div>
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
              <h3>Academia de Líderes ONU–UNI</h3>
              <p>3rd Cohort</p>
            </div>
          </section>

          <div className="right-divider" />

          <section className="tech-section">
            <h2 className="panel-heading">TECH STACK</h2>
            <div className="tech-grid">
              {stack.map(({ name, icon: Icon, color }) => (
                <div className="tech-item" key={name}>
                  <span className="tech-icon-shell">
                    <Icon style={{ color }} aria-hidden="true" />
                  </span>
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

function SectionHeading({
  number,
  title,
  subtitle,
}: {
  number: string
  title: string
  subtitle: string
}) {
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
      <SectionHeading
        number="01"
        title="PROJECTS"
        subtitle="Building technology from ideas to working systems."
      />

      <div className="project-grid">
        {projects.map((project, index) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrap">
              <div className={`project-visual project-visual-${index + 1}`} aria-hidden="true">
                <span>{project.title}</span>
              </div>
              <span className="project-index">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a href="#" className="project-link">
                VIEW PROJECT ↗
              </a>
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
          <h3>
            Gamified Space Education to Foster Early STEM Engagement in Girls:
            The ApuLab Educational Game
          </h3>
          <p className="research-meta">Co-author · Accepted Paper</p>
          <p className="research-details">
            77th International Astronautical Congress · IAF Space Education and
            Outreach Symposium · Paper ID: 117269
          </p>
          <a href="#" className="research-button">
            READ PAPER ↗
          </a>
        </div>

        <div className="research-feature-image research-feature-placeholder" aria-hidden="true">
          <span>RESEARCH VISUAL</span>
        </div>
      </article>
    </section>
  )
}

function useJourneyCount() {
  const [count, setCount] = useState(4)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setCount(1)
      else if (window.innerWidth < 900) setCount(2)
      else if (window.innerWidth < 1200) setCount(3)
      else setCount(4)
    }

    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  return count
}

function Journey() {
  const visibleCount = useJourneyCount()
  const [start, setStart] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStart((value) => (value + 1) % journeyItems.length)
    }, 4200)

    return () => window.clearInterval(interval)
  }, [])

  const visible = useMemo(
    () =>
      Array.from({ length: visibleCount }, (_, offset) => {
        const index = (start + offset) % journeyItems.length
        return { ...journeyItems[index], index }
      }),
    [start, visibleCount],
  )

  return (
    <section id="journey" className="section-shell content-section journey-section">
      <SectionHeading
        number="03"
        title="JOURNEY"
        subtitle="Events, programs, communities, and moments along the way."
      />

      <div
        className="journey-grid"
        style={{ gridTemplateColumns: `repeat(${visibleCount}, minmax(0, 1fr))` }}
      >
        {visible.map((item) => (
          <figure className="journey-card" key={`${item.title}-${item.index}`}>
            <div className={`journey-visual journey-visual-${(item.index % 4) + 1}`} aria-hidden="true">
              <span>{item.title}</span>
            </div>
            <figcaption>
              <strong>{item.title}</strong>
              <span>{item.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="journey-dots" aria-label="Journey carousel position">
        {journeyItems.map((item, index) => (
          <span
            key={item.title}
            className={index === start ? 'journey-dot active' : 'journey-dot'}
          />
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="section-shell site-footer">
      © 2026 · Designed &amp; built by Carla Acha
    </footer>
  )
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
