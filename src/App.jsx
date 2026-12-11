import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const navItems = [
  ['01', 'About', 'about'],
  ['02', 'Journey', 'journey'],
  ['03', 'Toolkit', 'toolkit'],
  ['04', 'Work', 'work'],
  ['05', 'Process', 'process'],
  ['06', 'Education', 'education'],
]

const responsibilities = [
  'Social media creative design',
  'Promotional graphic materials',
  'Instagram & Facebook creatives',
  'Reels and stories',
  'Visual concept development',
  'Typography and colour selection',
  'Layout design',
  'Feedback-based revisions',
]

const tools = [
  { name: 'Canva', mark: 'Ca', className: 'tool-canva', note: 'Layout and social creative design' },
  { name: 'Photoshop', mark: 'Ps', className: 'tool-photoshop', note: 'Image editing and visual composition' },
  { name: 'CorelDRAW', mark: 'Cd', className: 'tool-corel', note: 'Vector graphics and layout work' },
  { name: 'Illustrator', mark: 'Ai', className: 'tool-illustrator', note: 'Vector artwork and graphic design' },
]

const categories = [
  { number: '01', title: 'Social Media\nPosts', label: 'INSTAGRAM / FACEBOOK', className: 'category-post' },
  { number: '02', title: 'Reels\nCreatives', label: 'MOTION FIRST COMPOSITION', className: 'category-reels' },
  { number: '03', title: 'Stories', label: 'VERTICAL STORYTELLING', className: 'category-stories' },
  { number: '04', title: 'Graphic\nDesign', label: 'CONCEPT / COMPOSITION', className: 'category-graphic' },
]

const gallery = [
  { title: 'Visual Rhythm', type: 'COMPOSITION', className: 'art-one', size: 'tall' },
  { title: 'Make It Seen', type: 'SOCIAL CONCEPT', className: 'art-two', size: 'wide' },
  { title: 'The Blue Study', type: 'COLOUR STUDY', className: 'art-three', size: 'small' },
  { title: 'Quiet Impact', type: 'TYPOGRAPHIC STUDY', className: 'art-four', size: 'tall' },
  { title: 'Story Frame', type: 'VERTICAL CONCEPT', className: 'art-five', size: 'small' },
  { title: 'Shape / Space', type: 'LAYOUT STUDY', className: 'art-six', size: 'wide' },
]

const process = [
  ['01', 'Understand', 'Read the communication or promotional requirement.'],
  ['02', 'Explore', 'Develop creative concepts and visual directions.'],
  ['03', 'Compose', 'Work with typography, colour, images and layout.'],
  ['04', 'Design', 'Create the visual using appropriate design tools.'],
  ['05', 'Refine', 'Review feedback and improve the design.'],
  ['06', 'Finalize', 'Prepare the improved and finished version.'],
]

const education = [
  ['Graphic Design', 'Blueboxx Designs Animation', 'October 2025', 'Completed'],
  ['I.T.I.', 'Tirupati Pvt. Industrial Training Institute', '2022', '69%'],
  ['Class 12', 'Uma Vidyalaya', '2021', '48%'],
  ['Class 10', 'Silver Oak', '2017', '50%'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const root = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
    })

    const ticker = (time) => lenis.raf(time * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      gsap.from('.hero-name .word', {
        yPercent: 115,
        rotate: 3,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.15,
      })
      gsap.from('.hero-meta, .hero-actions, .hero-orbit', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.7,
      })

      gsap.utils.toArray('[data-reveal]:not(.gallery-card)').forEach((element) => {
        gsap.from(element, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('.gallery-card').forEach((card, index) => {
        gsap.from(card, {
          y: 90,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
          delay: (index % 3) * 0.08,
        })
      })

      gsap.to('.hero-art', {
        y: -60,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
      })

      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.2 },
      })

      gsap.utils.toArray('.process-step').forEach((step) => {
        gsap.from(step, {
          x: -35,
          opacity: 0,
          duration: 0.7,
          scrollTrigger: { trigger: step, start: 'top 82%', once: true },
        })
      })

      ScrollTrigger.refresh()
    }, root)

    return () => {
      ctx.revert()
      lenis.destroy()
      gsap.ticker.remove(ticker)
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? 'hidden' : ''

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        setLightbox(null)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen, lightbox])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main ref={root}>
      <div className="scroll-progress" />

      <header className="nav">
        <button className="brand" onClick={() => scrollTo('top')} aria-label="Back to top">
          <span>RD</span>
          <small>VISUAL DESIGNER</small>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item[2]} onClick={() => scrollTo(item[2])}>
              <sup>{item[0]}</sup>{item[1]}
            </button>
          ))}
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={21} />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
          <X />
        </button>
        {navItems.map((item) => (
          <button key={item[2]} onClick={() => scrollTo(item[2])}>
            <sup>{item[0]}</sup>{item[1]}
          </button>
        ))}
        <button className="menu-contact" onClick={() => scrollTo('contact')}>Let&apos;s connect <ArrowUpRight /></button>
      </div>

      <section className="hero" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring" />
          <span>IDEA / FORM / COLOUR /</span>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="poster poster-back">
            <span>NEW</span>
            <b>VISUAL</b>
          </div>
          <div className="poster poster-front">
            <div className="poster-sun" />
            <div className="poster-lines" />
            <span className="poster-kicker">SOCIAL / 001</span>
            <strong>MAKE<br />IT<br />CLEAR.</strong>
          </div>
          <div className="poster-caption">VISUAL STORYTELLING — 2026</div>
        </div>

        <div className="hero-content">
          <p className="hero-index">PORTFOLIO / 2026</p>
          <h1 className="hero-name" aria-label="Rawat Deepak">
            <span className="word-wrap"><span className="word">RAWAT</span></span>
            <span className="word-wrap"><span className="word">DEEPAK</span></span>
          </h1>
          <div className="hero-meta">
            <p>GRAPHIC DESIGNER</p>
            <p>SOCIAL MEDIA<br />CREATIVE DESIGNER</p>
          </div>
          <div className="hero-actions">
            <button className="button button-dark" onClick={() => scrollTo('work')}>
              Explore my work <ArrowDown size={16} />
            </button>
            <button className="text-link" onClick={() => scrollTo('about')}>About me <ArrowUpRight size={16} /></button>
            <button className="text-link" onClick={() => scrollTo('contact')}>Let&apos;s connect <ArrowUpRight size={16} /></button>
          </div>
        </div>

        <div className="hero-statement">Turning Ideas<br />Into Visual Stories.</div>
        <button className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to about">
          <span>SCROLL</span><ArrowDown size={15} />
        </button>
      </section>

      <section className="marquee" aria-label="Design disciplines">
        <div>
          <span>VISUAL COMPOSITION</span><b>✦</b>
          <span>SOCIAL MEDIA</span><b>✦</b>
          <span>CREATIVE CONCEPTS</span><b>✦</b>
          <span>LAYOUT DESIGN</span><b>✦</b>
          <span>VISUAL COMPOSITION</span><b>✦</b>
          <span>SOCIAL MEDIA</span><b>✦</b>
          <span>CREATIVE CONCEPTS</span><b>✦</b>
          <span>LAYOUT DESIGN</span><b>✦</b>
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-index" data-reveal>01 — ABOUT</div>
        <div className="about-heading" data-reveal>
          <h2>BEHIND EVERY<br /><em>VISUAL</em> IS AN IDEA.</h2>
        </div>
        <div className="about-grid">
          <div className="about-art" data-reveal>
            <div className="typographic-portrait">
              <span>IDEA</span>
              <strong>D</strong>
              <div className="portrait-crop">
                <span>FORM</span>
                <i />
                <span>COLOUR</span>
              </div>
            </div>
            <p>CREATIVE / DETAIL-ORIENTED / VISUAL THINKER</p>
          </div>
          <div className="about-copy" data-reveal>
            <span className="eyebrow">PROFESSIONAL PROFILE</span>
            <p className="lead">
              Creative and detail-oriented Graphic Designer with 9 months of practical experience.
            </p>
            <p>
              I create attractive visual layouts and digital creatives for social media, including posts,
              reels and stories. I enjoy combining graphic design with social media communication and
              developing clear, engaging compositions through feedback and revision.
            </p>
            <div className="about-tags">
              <span>Creative Thinking</span>
              <span>Visual Clarity</span>
              <span>Attention to Detail</span>
            </div>
          </div>
        </div>
      </section>

      <section className="journey section" id="journey">
        <div className="section-index" data-reveal>02 — CREATIVE JOURNEY</div>
        <div className="journey-header" data-reveal>
          <h2>EXPERIENCE,<br /><em>IN PRACTICE.</em></h2>
          <div className="experience-duration">
            <strong>9</strong>
            <span>MONTHS OF<br />PRACTICAL EXPERIENCE</span>
          </div>
        </div>
        <div className="journey-layout">
          <aside data-reveal>
            <span className="eyebrow">CURRENT EXPERIENCE</span>
            <h3>ASHVYA<br />SERVICES<br />PRIVATE LIMITED</h3>
            <p>Position<br /><strong>Graphic Designer</strong></p>
          </aside>
          <div className="responsibilities" data-reveal>
            {responsibilities.map((item, index) => (
              <div className="responsibility" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
                <ArrowUpRight size={18} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="toolkit section" id="toolkit">
        <div className="section-index" data-reveal>03 — CREATIVE TOOLKIT</div>
        <div className="toolkit-heading" data-reveal>
          <h2>THE TOOLS BEHIND<br />THE <em>CREATIVITY.</em></h2>
        </div>
        <div className="tool-grid">
          {tools.map((tool, index) => (
            <article className={`tool-card ${tool.className}`} key={tool.name} data-reveal>
              <span className="tool-number">0{index + 1}</span>
              <div className="tool-mark">{tool.mark}</div>
              <h3>{tool.name}</h3>
              <p>{tool.note}</p>
              <ArrowUpRight className="tool-arrow" />
            </article>
          ))}
        </div>
      </section>

      <section className="work section" id="work">
        <div className="section-index" data-reveal>04 — WHAT I CREATE</div>
        <div className="work-heading" data-reveal>
          <h2>FROM IDEAS TO<br /><em>VISUAL IMPACT.</em></h2>
          <p>CONCEPT EXPLORATIONS</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <article className={`category-card ${category.className}`} key={category.number} data-reveal>
              <div className="category-meta">
                <span>{category.number}</span>
                <small>{category.label}</small>
              </div>
              <div className="category-art">
                <div className="shape-a" />
                <div className="shape-b" />
                <strong>{category.title.split('\n').map((line, i) => <span key={i}>{line}</span>)}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="gallery" id="gallery">
        <div className="gallery-intro">
          <div className="section-index" data-reveal>05 — VISUAL GALLERY</div>
          <h2 data-reveal>SELECTED<br /><em>EXPERIMENTS.</em></h2>
        </div>
        <p className="gallery-disclaimer">Original concept explorations — not commissioned client work.</p>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <button
              className={`gallery-card ${item.size} ${item.className}`}
              key={item.title}
              onClick={() => setLightbox(item)}
              data-reveal
            >
              <div className="gallery-art">
                <span className="gallery-index">0{index + 1}</span>
                <span className="gallery-type">{item.type}</span>
                {index === 0 && <><b>RHYTHM</b><i /></>}
                {index === 1 && <><b>MAKE<br />IT SEEN</b><i /></>}
                {index === 2 && <><b>BLUE</b><i /></>}
                {index === 3 && <><b>QUIET</b><i /></>}
                {index === 4 && <><b>STORY</b><i /></>}
                {index === 5 && <><b>SPACE</b><i /></>}
              </div>
              <div className="gallery-caption">
                <h3>{item.title}</h3>
                <ArrowUpRight size={18} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="process section" id="process">
        <div className="section-index" data-reveal>06 — MY DESIGN PROCESS</div>
        <div className="process-heading" data-reveal>
          <h2>HOW I TURN<br /><em>IDEAS INTO VISUALS.</em></h2>
        </div>
        <div className="process-list">
          {process.map(([number, title, description]) => (
            <div className="process-step" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="philosophy section">
        <div className="section-index" data-reveal>07 — DESIGN PHILOSOPHY</div>
        <div className="philosophy-art" data-reveal>
          <div className="philosophy-disc"><span>DETAIL</span></div>
          <p>GOOD DESIGN<br />IS THOUGHTFUL<br />BEFORE IT IS BEAUTIFUL.</p>
        </div>
        <div className="philosophy-grid" data-reveal>
          {['Attention to Detail', 'Creative Thinking', 'Visual Clarity', 'Suitable Typography', 'Colour Selection', 'Feedback-Based Improvements'].map((value, index) => (
            <div key={value}>
              <span>0{index + 1}</span>
              <p>{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="education section" id="education">
        <div className="section-index" data-reveal>08 — EDUCATION</div>
        <div className="education-heading" data-reveal>
          <h2>THE FOUNDATION<br /><em>BEHIND THE FORM.</em></h2>
        </div>
        <div className="education-list">
          {education.map(([degree, institute, year, result], index) => (
            <article className="education-row" key={degree} data-reveal>
              <span>0{index + 1}</span>
              <h3>{degree}</h3>
              <p>{institute}</p>
              <div><time>{year}</time><strong>{result}</strong></div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contact-grid" aria-hidden="true" />
        <div className="contact-top" data-reveal>
          <span>09 — CONTACT</span>
          <span>AVAILABLE FOR CREATIVE OPPORTUNITIES</span>
        </div>
        <div className="contact-heading" data-reveal>
          <h2>HAVE AN IDEA?<br /><em>LET&apos;S MAKE IT VISUAL.</em></h2>
        </div>
        <p className="contact-copy" data-reveal>
          Every great visual begins with an idea. Let&apos;s turn your next idea into something memorable.
        </p>
        <div className="contact-actions" data-reveal>
          <a href="tel:+917016183664"><Phone size={18} /> Call now</a>
          <a href="mailto:deepakwwff@gmail.com"><Mail size={18} /> Email me</a>
          <a href="https://wa.me/917016183664" target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp me</a>
        </div>
        <div className="contact-details" data-reveal>
          <a href="tel:+917016183664">+91 7016183664</a>
          <a href="mailto:deepakwwff@gmail.com">deepakwwff@gmail.com</a>
        </div>
      </section>

      <footer>
        <div className="footer-name">RAWAT DEEPAK<br />MAHA VEERSINGH</div>
        <div className="footer-role">GRAPHIC DESIGNER | SOCIAL MEDIA CREATIVE DESIGNER</div>
        <button onClick={() => scrollTo('top')} aria-label="Back to top">
          <ArrowUpRight size={20} /> TOP
        </button>
      </footer>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.title}>
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Close preview"><X /></button>
          <div className={`lightbox-art ${lightbox.className}`}>
            <span>{lightbox.type}</span>
            <b>{lightbox.title}</b>
          </div>
          <div className="lightbox-caption">
            <h3>{lightbox.title}</h3>
            <p>Visual Experiment / Concept Exploration</p>
          </div>
        </div>
      )}
    </main>
  )
}

export default App
