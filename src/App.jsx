import { useEffect, useState } from 'react'
import {
  profile, about, skills, experience, projects, achievements, learning,
  gallery, galleryTabs, strengths, roadmap,
} from './data.js'

const HOST = 'suhail@core-sw01'

const sections = [
  ['about', 'about'],
  ['expertise', 'expertise'],
  ['experience', 'experience'],
  ['projects', 'projects'],
  ['roadmap', 'roadmap'],
  ['gallery', 'gallery'],
  ['contact', 'contact'],
]

const ascii = String.raw` ███████╗██╗  ██╗
 ██╔════╝██║ ██╔╝
 ███████╗█████╔╝
 ╚════██║██╔═██╗
 ███████║██║  ██╗
 ╚══════╝╚═╝  ╚═╝`

// Lines typed in the hero console. [kind, text]: cmd = typed, out/ok/hl = printed.
const script = [
  ['cmd', 'show running-config | section profile'],
  ['out', `name        ${profile.name}\nrole        ${profile.role}\nlocation    ${profile.location}\n`],
  ['cmd', 'show vlan brief'],
  ['out', 'VLAN  Name            Status\n'],
  ['ok', '10    FORTIGATE-FW    active\n20    VPN-NAT         active\n30    ACTIVE-DIR-GPO  active\n40    PYTHON-AUTO     active\n'],
  ['cmd', 'show career next'],
  ['hl', `${profile.targets.join(' · ')}\n`],
]

function Console() {
  const [shown, setShown] = useState([])
  const [typing, setTyping] = useState('')
  useEffect(() => {
    let alive = true
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    const run = async () => {
      while (alive) {
        setShown([])
        for (const [kind, text] of script) {
          if (!alive) return
          if (kind === 'cmd' && !reduce) {
            for (let i = 1; i <= text.length && alive; i++) {
              setTyping(text.slice(0, i))
              await wait(38)
            }
            await wait(250)
            setTyping('')
          }
          setShown((s) => [...s, [kind, text]])
          await wait(kind === 'cmd' ? 200 : 650)
        }
        if (reduce) return
        await wait(6000)
      }
    }
    run()
    return () => {
      alive = false
    }
  }, [])
  return (
    <div className="console" aria-label="Profile console">
      <div className="bar">
        <i /> <i /> <i />
        <span>ssh {HOST}</span>
      </div>
      <pre>
        {shown.map(([kind, text], i) =>
          kind === 'cmd' ? (
            <span key={i}>
              <span className="g">core-sw01#</span> <span className="c">{text}</span>
              {'\n'}
            </span>
          ) : (
            <span key={i} className={kind}>
              {text}
            </span>
          ),
        )}
        <span className="g">core-sw01#</span> <span className="c">{typing}</span>
        <span className="caret">▌</span>
      </pre>
    </div>
  )
}

function Neofetch() {
  const rows = [
    ['User', profile.name],
    ['Role', profile.role],
    ['Host', 'Microsafe Surveillance Security LLC'],
    ['Location', profile.location],
    ['Uptime', 'B.Tech IT (Hons) 2025 · CGPA 9.1'],
    ['Shell', 'Python · Claude Code'],
    ['Stack', 'FortiGate · AD/GPO · VLAN · VPN'],
    ['Lang', profile.languages.join(', ')],
    ['Seeking', profile.targets.join(' / ')],
  ]
  return (
    <div className="neofetch">
      <pre className="logo-art">{ascii}</pre>
      <div className="nf-info">
        <p className="nf-title">
          <span className="g">suhail</span>@<span className="g">dubai</span>
        </p>
        <p className="nf-rule">------------------</p>
        {rows.map(([k, v]) => (
          <p key={k}>
            <span className="k">{k}</span>: {v}
          </p>
        ))}
        <p className="blocks">
          {['#0d1117', '#f85149', '#3fb950', '#d29922', '#58a6ff', '#bc8cff', '#39c5cf', '#c9d1d9'].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </p>
      </div>
    </div>
  )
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
      { threshold: 0.08 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

function Prompt({ id, cmd, title }) {
  return (
    <div className="prompt reveal" id={id}>
      <p className="cmdline">
        <span className="g">{HOST}</span>:<span className="b">~</span>$ <span className="c">{cmd}</span>
      </p>
      <h2>{title}</h2>
    </div>
  )
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [tab, setTab] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const [active, setActive] = useState('')
  useReveal(tab)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    const onScroll = () => {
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

  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <header className="nav">
        <a href="#top" className="brand">
          <span className="g">●</span> {HOST}
        </a>
        <button className="menu-btn" aria-label="Menu" onClick={() => setMenu(!menu)}>
          {menu ? '✕' : '☰'}
        </button>
        <nav className={menu ? 'open' : ''}>
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} onClick={() => setMenu(false)}>
              ~/{label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-head">
            <p className="status">
              <span className="led" /> link up · {profile.location} · open to {profile.focus.join(', ').toLowerCase()} roles
            </p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
          </div>
          <div className="hero-grid">
            <Console />
            <div className="side">
              <Neofetch />
              <div className="cta">
                <a className="btn primary" href="#experience">./view-experience</a>
                <a className="btn" href="#contact">./contact</a>
                {profile.cv && (
                  <a className="btn" href={profile.cv} download>
                    ./download-cv
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <Prompt id="about" cmd="cat about.md" title="About" />
          <div className="about reveal">
            <div className="prose">
              {about.text.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="stats">
              {about.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <span className="value">{s.value}</span>
                  <span className="label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <Prompt id="expertise" cmd="show running-config | section expertise" title="Expertise" />
          <div className="config">
            {strengths.map((s, i) => (
              <div className="block reveal" key={s.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <p>
                  <span className="y">interface</span> <span className="c">{s.title.replace(/ & | /g, '-')}</span>
                </p>
                <p className="desc">
                  <span className="m"> description</span> {s.text}
                </p>
                <p className="m"> no shutdown</p>
              </div>
            ))}
          </div>

          <p className="cmdline sub reveal">
            <span className="g">core-sw01#</span> <span className="c">show vlan brief</span>
          </p>
          <div className="vlan reveal">
            <div className="vrow head">
              <span>VLAN</span>
              <span>Name</span>
              <span>Members</span>
            </div>
            {skills.map((g, i) => (
              <div className="vrow" key={g.group}>
                <span className="g">{(i + 1) * 10}</span>
                <span className="name">{g.group.toUpperCase().replace(/ & | /g, '-')}</span>
                <span className="members">
                  {g.items.map((s) => (
                    <em key={s}>{s}</em>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <Prompt id="experience" cmd="show logging | include CAREER" title="Experience" />
          <ol className="log">
            {experience.map((job, i) => (
              <li className="reveal" key={job.title + job.period}>
                <div className="log-head">
                  <span className="ts">{job.period}</span>
                  <span className={i === 0 ? 'sev live' : 'sev'}>{i === 0 ? '%ROLE-5-ACTIVE' : '%ROLE-6-COMPLETED'}</span>
                </div>
                <h3>{job.title}</h3>
                <p className="org">{job.org}</p>
                {job.client && <p className="client">{job.client}</p>}
                <ul>
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="section">
          <Prompt id="projects" cmd="ls -la ~/projects" title="Projects & research" />
          <div className="projects">
            {projects.map((p, i) => (
              <article className="card reveal" key={p.title} style={{ transitionDelay: `${i * 60}ms` }}>
                <p className="perm">
                  drwxr-xr-x <span className="b">{p.tag.toLowerCase().replace(/ · | /g, '-')}/</span>
                </p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <p className="tech">
                  {p.tech.map((t) => (
                    <span key={t}>#{t.toLowerCase().replace(/ /g, '-')}</span>
                  ))}
                </p>
                {p.link && (
                  <a className="more" href={p.link} target="_blank" rel="noreferrer">
                    git clone →
                  </a>
                )}
              </article>
            ))}
          </div>

          <p className="cmdline sub reveal">
            <span className="g">core-sw01#</span> <span className="c">cat achievements.log</span>
          </p>
          <ul className="wins">
            {achievements.map((a) => (
              <li className="reveal" key={a.title}>
                <span className="g">[ OK ]</span>
                <div>
                  <strong>{a.title}</strong>
                  <span className="m">{a.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="section">
          <Prompt id="roadmap" cmd="show upgrade-path" title="Certification roadmap" />
          <ol className="path">
            {roadmap.map((r) => (
              <li className={`reveal ${r.status}`} key={r.title}>
                <span className="tag">{r.status === 'done' ? '[ DONE ]' : r.status === 'now' ? '[ ..   ]' : '[ NEXT ]'}</span>
                <span className="t">{r.title}</span>
                <span className="m">{r.detail}</span>
              </li>
            ))}
          </ol>
          <p className="m small reveal">courses: {learning.join(' · ')}</p>
        </section>

        <section className="section">
          <Prompt id="gallery" cmd="ls ~/gallery" title="Gallery" />
          <div className="tabs reveal">
            {galleryTabs.map((t) => (
              <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>
                --{t.toLowerCase()}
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

        <section className="section">
          <Prompt id="contact" cmd="ssh hire@suhail" title="Let’s talk." />
          <div className="contact reveal">
            <p>
              Hiring for a Network Engineer, Security Engineer or SOC Analyst role? My inbox is open.
            </p>
            <div className="cta">
              <a className="btn primary" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin ↗
              </a>
              {profile.github && (
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                  github ↗
                </a>
              )}
            </div>
            <p className="m">Connection to {HOST} established. {profile.location}.</p>
          </div>
        </section>
      </main>

      <footer>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="m">
          <span className="led" /> all interfaces up · 0 packets dropped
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
