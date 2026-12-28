import { useEffect, useRef, useState } from 'react'
import NetworkCanvas from './NetworkCanvas.jsx'
import {
  profile, about, skills, experience, projects, achievements, learning,
  gallery, galleryTabs, strengths, roadmap,
} from './data.js'

const sections = [
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['roadmap', 'Roadmap'],
  ['gallery', 'Gallery'],
  ['contact', 'Contact'],
]

const icons = {
  shield: <path d="M12 2l8 3v6c0 5-3.5 9.5-8 11-4.5-1.5-8-6-8-11V5l8-3zm-1 13l6-6-1.4-1.4L11 12.2 8.4 9.6 7 11l4 4z" />,
  net: <path d="M10 2h4v4h-1v3h6v3h1v4h-4v-4h1v-1H7v1h1v4H4v-4h1v-3h6V6h-1V2zM4 18h4v4H4v-4zm12 0h4v4h-4v-4zm-6 0h4v4h-4v-4z" />,
  id: <path d="M3 5h18v14H3V5zm2 2v10h14V7H5zm3 2a2 2 0 110 4 2 2 0 010-4zm-3 6c0-1.3 2-2 3-2s3 .7 3 2v1H5v-1zm8-5h5v1.5h-5V10zm0 3h4v1.5h-4V13z" />,
  pulse: <path d="M2 12h4l2-6 4 12 3-9 2 3h5v2h-6l-1-1.5-3 9-4-12-1 3.5H2v-2z" />,
  bolt: <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />,
}

function useTyping(words, speed = 45, pause = 2200) {
  const [text, setText] = useState('')
  const [i, setI] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    const done = !deleting && text === word
    const cleared = deleting && text === ''
    const t = setTimeout(
      () => {
        if (done) setDeleting(true)
        else if (cleared) {
          setDeleting(false)
          setI(i + 1)
        } else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      },
      done ? pause : deleting ? 18 : speed,
    )
    return () => clearTimeout(t)
  }, [text, deleting, i, words, speed, pause])
  return text
}

function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Counter({ value }) {
  const match = String(value).match(/^([\d.]+)(.*)$/)
  const ref = useRef(null)
  const [shown, setShown] = useState(match ? '0' : value)
  useEffect(() => {
    if (!match) return
    const target = parseFloat(match[1])
    const decimals = (match[1].split('.')[1] || '').length
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / 1400)
        const eased = 1 - Math.pow(1 - p, 3)
        setShown((target * eased).toFixed(decimals))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [value]) // eslint-disable-line
  return (
    <span className="value" ref={ref}>
      {shown}
      {match ? match[2] : ''}
    </span>
  )
}

function SectionHead({ n, kicker, title, id }) {
  return (
    <div className="section-head reveal" id={id}>
      <span className="num">0{n}</span>
      <div>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
    </div>
  )
}

function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export default function App() {
  const typed = useTyping(profile.now)
  const [menu, setMenu] = useState(false)
  const [tab, setTab] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  useReveal(tab)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      setProgress(max > 0 ? scrollY / max : 0)
      let cur = ''
      for (const [id] of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.4) cur = id
      }
      setActive(cur)
    }
    addEventListener('keydown', onKey)
    addEventListener('scroll', onScroll, { passive: true })
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('scroll', onScroll)
    }
  }, [])

  const shots = gallery.filter((g) => tab === 'All' || g.cat === tab)
  const marquee = skills.flatMap((g) => g.items)

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <a className="skip" href="#about">Skip to content</a>
      <header className="nav">
        <a href="#top" className="logo">
          <span className="logo-mark">S</span>
          <span>
            suhail<span className="accent">.sec</span>
          </span>
        </a>
        <button className="menu-btn" aria-label="Menu" onClick={() => setMenu(!menu)}>
          {menu ? '✕' : '☰'}
        </button>
        <nav className={menu ? 'open' : ''}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href={`mailto:${profile.email}`}>Hire me</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <NetworkCanvas />
          <div className="hero-glow" />
          <div className="hero-inner">
            <div className="hero-text">
              <p className="avail">
                <span className="dot" /> Available for network & security roles · {profile.location}
              </p>
              <h1>
                <span className="hello">Hi, I’m</span>
                <span className="grad">{profile.name}</span>
              </h1>
              <p className="role">{profile.role}</p>
              <ul className="focus">
                {profile.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <div className="terminal">
                <div className="term-bar">
                  <i /> <i /> <i /> <span>suhail@soc ~ status</span>
                </div>
                <p>
                  <span className="accent">$</span> show current-focus
                </p>
                <p className="term-out">
                  <span className="accent">▸</span> {typed}
                  <span className="caret">▌</span>
                </p>
              </div>
              <div className="cta">
                {profile.cv && (
                  <a className="btn primary" href={profile.cv} download>
                    Download CV ↓
                  </a>
                )}
                <a className={profile.cv ? 'btn' : 'btn primary'} href="#experience">
                  View experience
                </a>
              </div>
            </div>

            <div className="hero-photo">
              <div className="frame">
                <img src={profile.photo} alt={profile.name} />
              </div>
            </div>
          </div>
          <a href="#about" className="scroll" aria-label="Scroll down">
            <span />
          </a>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i}>
                {m} <i>◆</i>
              </span>
            ))}
          </div>
        </div>

        <section className="section">
          <SectionHead n={1} kicker="Who I am" title="Engineer by day, builder by habit." id="about" />
          <div className="about">
            <div className="reveal">
              {about.text.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="facts">
                <div><span>Based in</span>{profile.location}</div>
                <div><span>From</span>{profile.origin}</div>
                <div><span>Languages</span>{profile.languages.join(', ')}</div>
                <div><span>Looking for</span>{profile.targets.join(' · ')}</div>
              </div>
            </div>
            <div className="stats">
              {about.stats.map((s, i) => (
                <div className="stat reveal" style={{ transitionDelay: `${i * 80}ms` }} key={s.label} onMouseMove={spotlight}>
                  <Counter value={s.value} />
                  <span className="label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <SectionHead n={2} kicker="What I bring" title="Core expertise" id="expertise" />
          <div className="strengths">
            {strengths.map((s, i) => (
              <div className="card strength reveal" style={{ transitionDelay: `${i * 70}ms` }} key={s.title} onMouseMove={spotlight}>
                <svg viewBox="0 0 24 24" className="icon">{icons[s.icon]}</svg>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="skills">
            {skills.map((g) => (
              <div className="skill-row reveal" key={g.group}>
                <h4>{g.group}</h4>
                <ul>
                  {g.items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <SectionHead n={3} kicker="Where I’ve worked" title="Experience" id="experience" />
          <ol className="timeline">
            {experience.map((job, i) => (
              <li className={`reveal ${i === 0 ? 'current' : ''}`} key={job.title + job.period}>
                <div className="when">
                  <span className="period">{job.period}</span>
                  {i === 0 && <span className="live">Current</span>}
                </div>
                <div className="card job" onMouseMove={spotlight}>
                  <h3>{job.title}</h3>
                  <p className="org">{job.org}</p>
                  {job.client && <p className="client">{job.client}</p>}
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <SectionHead n={4} kicker="Selected work" title="Projects & research" id="projects" />
          <div className="projects">
            {projects.map((p, i) => (
              <article className="card project reveal" style={{ transitionDelay: `${i * 70}ms` }} key={p.title} onMouseMove={spotlight}>
                <div className="project-top">
                  <span className="tag">{p.tag}</span>
                  <span className="pnum">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tech">
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                {p.link && (
                  <a className="more" href={p.link} target="_blank" rel="noreferrer">
                    View code →
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="achieve">
            <h3 className="sub reveal">Achievements & education</h3>
            <ul className="wins">
              {achievements.map((a) => (
                <li className="reveal" key={a.title}>
                  <span className="trophy">★</span>
                  <div>
                    <strong>{a.title}</strong>
                    <span className="dim">{a.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <SectionHead n={5} kicker="Always learning" title="Certification roadmap" id="roadmap" />
          <div className="roadmap">
            {roadmap.map((r, i) => (
              <div className={`step reveal ${r.status}`} style={{ transitionDelay: `${i * 60}ms` }} key={r.title}>
                <span className="state">{r.status === 'done' ? 'Completed' : r.status === 'now' ? 'In progress' : 'Up next'}</span>
                <h4>{r.title}</h4>
                <p>{r.detail}</p>
              </div>
            ))}
          </div>
          <p className="dim small reveal">Courses: {learning.join(' · ')}</p>
        </section>

        <section className="section">
          <SectionHead n={6} kicker="Moments" title="Gallery" id="gallery" />
          <div className="tabs reveal">
            {galleryTabs.map((t) => (
              <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="gallery">
            {shots.map((g) => (
              <button className="shot reveal" key={g.src} onClick={() => setLightbox(g)}>
                {g.type === 'video' ? (
                  <video src={g.src} poster={g.poster} muted loop playsInline autoPlay />
                ) : (
                  <img src={g.src} alt={g.caption} loading="lazy" />
                )}
                <span>{g.caption}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="section contact">
          <div className="contact-card reveal">
            <NetworkCanvas />
            <div className="contact-inner">
              <p className="kicker">07 · Contact</p>
              <h2 id="contact">
                Building a secure network? <br />
                <span className="grad">Let’s talk.</span>
              </h2>
              <p className="dim">Open to Network Engineer, Security Engineer and SOC Analyst opportunities in the UAE and beyond.</p>
              <div className="cta">
                <a className="btn primary" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                {profile.github && (
                  <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name} · Dubai, UAE</span>
        <span className="dim">
          <span className="dot" /> all systems operational
        </span>
      </footer>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          {lightbox.type === 'video' ? (
            <video src={lightbox.src} controls autoPlay onClick={(e) => e.stopPropagation()} />
          ) : (
            <img src={lightbox.src} alt={lightbox.caption} />
          )}
          <p>{lightbox.caption}</p>
        </div>
      )}
    </>
  )
}
