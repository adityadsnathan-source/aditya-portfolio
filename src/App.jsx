import { useEffect, useState } from 'react'
import './App.css'

const projects = [
  {
    number: '01',
    title: 'Orbit Finance',
    category: 'Product design · Development',
    description:
      'A focused financial dashboard that turns complex portfolio data into clear, confident decisions.',
    accent: 'orange',
  },
  {
    number: '02',
    title: 'Mono Studio',
    category: 'Creative direction · Web',
    description:
      'A bold digital identity and portfolio system for an independent motion design studio.',
    accent: 'pink',
  },
  {
    number: '03',
    title: 'Field Notes',
    category: 'Strategy · Experience',
    description:
      'An editorial platform built around stories, research, and a slower way of exploring ideas.',
    accent: 'lime',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false)
    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="nav-wrap">
        <a className="brand" href="#top" aria-label="Aditya home" onClick={closeMenu}>
          ADITYA<span>®</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="mailto:hello@aditya.dev" onClick={closeMenu}>Contact ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <p className="eyebrow">Independent developer · 2026</p>
          <h1>
            Ideas into
            <span>digital matter.</span>
          </h1>

          <div className="hero-footer">
            <p>
              I’m Aditya, a developer crafting thoughtful digital experiences
              with a sharp eye for design.
            </p>
            <a className="circle-link" href="#work" aria-label="View selected work">
              <span>View</span>
              <b>work ↓</b>
            </a>
          </div>

          <div className="hero-shape" aria-hidden="true">
            <div className="shape-ring" />
            <div className="shape-core">A</div>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-heading">
            <p>01 / Selected work</p>
            <h2>Built with purpose.</h2>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className={`project-visual ${project.accent}`}>
                  <span className="visual-mark">{project.number}</span>
                  <div className="visual-object">
                    {project.accent === 'orange' && (
                      <div className="orbit-card">
                        <div className="mini-nav" />
                        <div className="chart" />
                      </div>
                    )}
                    {project.accent === 'pink' && (
                      <div className="poster">
                        <span>MONO</span>
                        <i />
                      </div>
                    )}
                    {project.accent === 'lime' && (
                      <div className="notebook">
                        <span>FIELD<br />NOTES</span>
                      </div>
                    )}
                  </div>
                  <a href="#contact" aria-label={`View ${project.title}`}>↗</a>
                </div>
                <div className="project-meta">
                  <div>
                    <p>{project.number}</p>
                    <h3>{project.title}</h3>
                  </div>
                  <div>
                    <p>{project.category}</p>
                    <p className="project-description">{project.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <p className="section-label">02 / About</p>
          <div className="about-grid">
            <h2>
              Curious mind.
              <br />
              <em>Careful craft.</em>
            </h2>
            <div className="about-copy">
              <p>
                I work across design and code to make useful things feel
                inevitable. My practice blends clear thinking, playful
                experimentation, and attention to every detail.
              </p>
              <div className="skills">
                <span>React</span>
                <span>JavaScript</span>
                <span>UI/UX</span>
                <span>Creative Development</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <p>Have a project in mind?</p>
          <a href="mailto:hello@aditya.dev">
            Let’s talk
            <span>↗</span>
          </a>
        </section>
      </main>

      <footer>
        <p>© 2026 Aditya</p>
        <div>
          <a href="#top">LinkedIn ↗</a>
          <a href="#top">GitHub ↗</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
