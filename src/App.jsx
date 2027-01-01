import { useState } from 'react'
import { SiReact, SiLaravel, SiNextdotjs, SiDocker, SiSupabase, SiClaude } from 'react-icons/si'
import { profile, experience, projects, skills } from './data.js'
import Dogs from './Dog.jsx'

const tech = {
  'React.js': { Icon: SiReact, color: '#087ea4' },
  Laravel: { Icon: SiLaravel, color: '#e0291d' },
  'Next.js': { Icon: SiNextdotjs, color: '#000000' },
  Docker: { Icon: SiDocker, color: '#2496ed' },
  Supabase: { Icon: SiSupabase, color: '#2f9e6e' },
  'Claude AI': { Icon: SiClaude, color: '#d97757' },
}
const filters = ['All', ...Object.keys(tech)]

export default function App() {
  const [filter, setFilter] = useState('All')
  const shown = projects.filter((p) => filter === 'All' || p.tech === filter)
  const links = [
    profile.email && ['Email me', `mailto:${profile.email}`],
    profile.github && ['GitHub', profile.github],
    profile.linkedin && ['LinkedIn', profile.linkedin],
  ].filter(Boolean)

  return (
    <main className="wrap">
      <section className="hero">
        <div>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.intro}</p>
          <p>{profile.motivation}</p>
          <div className="stack">
            {Object.entries(tech).map(([name, { Icon, color }]) => (
              <span key={name}><Icon color={color} aria-hidden="true" />{name}</span>
            ))}
          </div>
        </div>
        <div className="arch">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
        </div>
      </section>

      <section id="projects">
        <div className="head">
          <h2>Projects</h2>
          <div className="filters" role="group" aria-label="Filter projects by technology">
            {filters.map((f) => (
              <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="grid">
          {shown.map((p) => {
            const { Icon, color } = tech[p.tech]
            return (
              <article key={p.title} style={{ '--tech': color }}>
                <div className="icon"><Icon aria-hidden="true" /></div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <strong>{p.tech}</strong>
              </article>
            )
          })}
        </div>
      </section>

      <section className="work">
        <div>
          <h2>Experience</h2>
          <h3>{experience.title}</h3>
          <p>{experience.text}</p>
        </div>
        <ul>
          {experience.duties.map((d) => <li key={d}>{d}</li>)}
        </ul>
      </section>

      <section>
        <h2>Skills</h2>
        <ul className="skills">
          {skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>

      {links.length > 0 && (
        <section>
          <h2>Contact</h2>
          {links.map(([label, href]) => <a key={label} className="button" href={href}>{label}</a>)}
        </section>
      )}

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
      <Dogs />
    </main>
  )
}