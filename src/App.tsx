import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MoveUpRight, Sparkles } from 'lucide-react'
import { animate, inView, stagger } from 'motion'

const projects = [
  {
    number: '01',
    name: 'Myraa AI',
    type: 'AI ASSISTANT · PRODUCT CONCEPT',
    description: 'A personal AI assistant concept focused on natural interaction, voice experiences and a thoughtful interface.',
    tags: ['React', 'TypeScript', 'AI'],
    tone: 'peach',
    mark: 'M.'
  },
  {
    number: '02',
    name: 'Creative Web',
    type: 'WEB DESIGN · DEVELOPMENT',
    description: 'A collection of experiments exploring expressive layouts, motion, typography and responsive web experiences.',
    tags: ['Web design', 'Animation', 'Frontend'],
    tone: 'blue',
    mark: '↗'
  },
  {
    number: '03',
    name: 'Gesture Lab',
    type: 'INTERACTION · EXPERIMENT',
    description: 'Exploring more natural ways to interact with technology through camera-based gestures and interface ideas.',
    tags: ['Computer vision', 'UI', 'Prototyping'],
    tone: 'lime',
    mark: '◎'
  }
]

function App() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (hero) {
      animate(hero.querySelectorAll('[data-hero]'), { opacity: [0, 1], y: [28, 0] }, {
        delay: stagger(0.12), duration: 0.8, ease: [0.22, 1, 0.36, 1]
      })
    }
    const cleanups: Array<() => void> = []
    document.querySelectorAll('[data-reveal]').forEach((element) => {
      const stop = inView(element, () => {
        animate(element, { opacity: [0, 1], y: [30, 0] }, { duration: 0.75, ease: [0.22, 1, 0.36, 1] })
      }, { amount: 0.15 })
      cleanups.push(stop)
    })

    let lenis: { raf: (time: number) => void; destroy: () => void } | undefined
    let frame = 0
    let cancelled = false
    import('lenis').then(({ default: Lenis }) => {
      if (cancelled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      lenis = new Lenis({ lerp: 0.085, smoothWheel: true })
      const raf = (time: number) => {
        lenis?.raf(time)
        frame = requestAnimationFrame(raf)
      }
      frame = requestAnimationFrame(raf)
    })
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      lenis?.destroy()
      cleanups.forEach((stop) => stop())
    }
  }, [])

  return (
    <main>
      <nav className="nav shell">
        <a className="wordmark" href="#top">SD<span>®</span></a>
        <div className="nav-links">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>
        <a className="availability" href="#contact"><span /> AVAILABLE FOR IDEAS</a>
      </nav>

      <section className="hero shell" id="top" ref={heroRef}>
        <div className="hero-topline" data-hero>
          <span>INDEPENDENT DEVELOPER & CREATOR</span>
          <span>BASED IN NEPAL · 2026</span>
        </div>
        <div className="hero-title-wrap">
          <h1 data-hero>Making digital<br /><span className="serif">things</span> feel <span className="outline">alive.</span></h1>
          <div className="hero-sticker" data-hero><Sparkles size={19} /><span>CURIOUS<br />BY NATURE</span></div>
        </div>
        <div className="hero-bottom" data-hero>
          <p>I’m Saurav — a developer exploring the intersection of technology, creativity and human experiences.</p>
          <a className="round-link" href="#work" aria-label="Scroll to selected work"><ArrowDown size={20} /></a>
          <span className="hero-index">PORTFOLIO<br />2026 — 001</span>
        </div>
        <div className="hero-art" aria-label="Abstract decorative artwork">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-core">S<span>.</span></div>
          <span className="art-label">IDEAS IN MOTION ↗</span>
        </div>
      </section>

      <section className="marquee" aria-label="Areas of interest">
        <div className="marquee-track">CREATIVE DEVELOPMENT <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b> INTERACTION DESIGN <b>✳</b> CREATIVE DEVELOPMENT <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b></div>
      </section>

      <section className="work-section shell section" id="work">
        <div className="section-heading" data-reveal>
          <div><span className="eyebrow">01 / SELECTED WORK</span><h2>Things I’ve<br /><em>been building.</em></h2></div>
          <p>A few explorations where code meets curiosity. Each project is a chance to learn, experiment and make something useful.</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.number} data-reveal>
              <div className={`project-art ${project.tone}`}>
                <span className="project-number">{project.number} / 03</span>
                <span className="project-mark">{project.mark}</span>
                <span className="project-art-caption">A WORK IN PROGRESS</span>
              </div>
              <div className="project-info">
                <div><span className="eyebrow">{project.type}</span><h3>{project.name}</h3></div>
                <p>{project.description}</p>
                <div className="project-foot"><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><span className="project-arrow"><ArrowUpRight size={21} /></span></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <div className="shell about-grid">
          <div className="about-visual" data-reveal>
            <div className="portrait-placeholder"><span>SD</span><small>CREATIVE MIND<br />ALWAYS LEARNING</small></div>
            <span className="visual-note">A LITTLE BIT OF<br />LOGIC. A LOT OF<br />IMAGINATION.</span>
          </div>
          <div className="about-copy" data-reveal>
            <span className="eyebrow">02 / A LITTLE ABOUT ME</span>
            <h2>Curiosity is<br />my <em>starting point.</em></h2>
            <p>I’m Saurav Dhital, a developer and technology enthusiast who enjoys turning ideas into digital experiences. I like exploring how things work, learning new tools and building projects that bring creativity and technology together.</p>
            <p>From AI experiments to interactive websites, I’m always looking for the next thing to understand, make and improve.</p>
            <div className="skills"><span>WHAT I EXPLORE</span><div>WEB DEVELOPMENT</div><div>ARTIFICIAL INTELLIGENCE</div><div>INTERACTION & MOTION</div><div>CREATIVE TECHNOLOGY</div></div>
          </div>
        </div>
      </section>

      <section className="contact-section shell section" id="contact" data-reveal>
        <span className="eyebrow">03 / HAVE A GOOD IDEA?</span>
        <h2>Let’s make<br /><em>it happen.</em></h2>
        <a className="contact-link" href="mailto:hello@sauravdhital.com">hello@sauravdhital.com <MoveUpRight size={24} /></a>
        <div className="contact-orbit"><div>LET’S<br />CREATE<br />SOMETHING<br />GOOD ✳</div></div>
      </section>

      <footer className="footer shell">
        <a className="wordmark" href="#top">SD<span>®</span></a>
        <span>DESIGNED & DEVELOPED BY SAURAV DHITAL</span>
        <div className="socials">
          <a href="https://github.com/dhitalsaurav468-svg" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href="mailto:hello@sauravdhital.com" aria-label="Email"><Mail size={18} /></a>
        </div>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
      <div className="copyright">© 2026 SAURAV DHITAL · BUILT WITH CURIOSITY</div>
    </main>
  )
}

export default App