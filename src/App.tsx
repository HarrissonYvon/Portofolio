import { useState } from 'react'

const currentYear = new Date().getFullYear()
const cvUrl = `${import.meta.env.BASE_URL}CV_Michel_Harrisson_Yvon.pdf`

const experiences = [
  {
    period: 'Juin 2025 — aujourd’hui',
    role: 'Agent informatique polyvalent',
    company: 'Nanoé Madagascar',
    detail:
      "Automatisation des flux de données d’exploitation avec Python, SQL et Airtable. Création d’outils VBA pour améliorer le suivi des opérations et la productivité dans les énergies renouvelables.",
    tag: 'Données · Automatisation',
  },
  {
    period: 'Nov. 2024 — juin 2025',
    role: 'Développeur collaborateur',
    company: 'Projet freelance · FlutterFlow',
    detail:
      'Conception et développement de l’interface utilisateur d’une application avec FlutterFlow.',
    tag: 'Application · UI',
  },
  {
    period: 'Juil. — oct. 2024',
    role: 'Stagiaire en ingénierie mécanique',
    company: 'Orange Digital Center · Orange Summer Challenge',
    detail:
      'Conception et réalisation de solutions mécaniques pour Plastikôo, un projet à impact environnemental.',
    tag: 'Conception · Prototypage',
  },
  {
    period: 'Depuis avril 2025',
    role: 'Co-fondateur',
    company: 'Plastikôo Madagascar',
    detail:
      'Participation active aux différentes phases de développement de la start-up et à la concrétisation de son projet.',
    tag: 'Entrepreneuriat · Impact',
  },
]

const skills = [
  { name: 'React', group: 'Web & produit', featured: true },
  { name: 'Vibe coding', group: 'Web & produit', featured: true },
  { name: 'FlutterFlow', group: 'Web & produit' },
  { name: 'Python', group: 'Automatisation' },
  { name: 'VBA Excel', group: 'Automatisation' },
  { name: 'SQL · Airtable', group: 'Automatisation' },
  { name: 'SolidWorks · CATIA V5', group: 'Ingénierie' },
  { name: 'AutoCAD · COMSOL', group: 'Ingénierie' },
  { name: 'Maintenance · usinage · soudure', group: 'Ingénierie' },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.2 10h11.6M10 4.2l5.8 5.8-5.8 5.8" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M10 2.8v9.1m0 0 3.5-3.5M10 11.9 6.5 8.4M3.3 13v3.7h13.4V13" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="wordmark" href="#accueil" onClick={closeMenu} aria-label="Accueil">
          MH<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navigation principale">
          <a href="#profil" onClick={closeMenu}>Profil</a>
          <a href="#parcours" onClick={closeMenu}>Parcours</a>
          <a href="#competences" onClick={closeMenu}>Compétences</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Me contacter <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="accueil">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Disponible pour de nouvelles opportunités</p>
            <h1>
              Michel Harrisson
              <span>Yvon Randriamihaja</span>
            </h1>
            <p className="hero-role">Ingénieur en génie mécanique <span>×</span> développeur</p>
            <p className="hero-intro">
              Je relie ingénierie et numérique pour imaginer des outils utiles,
              automatiser les tâches répétitives et faire avancer les idées.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Parlons de votre projet <ArrowIcon />
              </a>
              <a className="button button-quiet" href={cvUrl} target="_blank" rel="noopener noreferrer">
                <DownloadIcon /> Télécharger mon CV
              </a>
            </div>
            <div className="hero-meta">
              <span><i className="meta-mark">⌖</i> Tanjombato, Madagascar</span>
              <span><i className="meta-mark">↗</i> Français · Anglais</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Présentation de Michel Harrisson Yvon">
            <div className="art-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="portrait-card">
              <div className="portrait-initials">MHY</div>
              <div className="portrait-caption">
                <span>INGÉNIEUR & BUILDER</span>
                <span>ANTANANARIVO · MG</span>
              </div>
            </div>
            <div className="floating-note note-react"><span className="note-symbol">R</span><span>React<br /><small>Front-end</small></span></div>
            <div className="floating-note note-automation"><span className="note-symbol note-spark">✳</span><span>Automatiser<br /><small>pour mieux créer</small></span></div>
            <div className="art-index">01 / 04</div>
          </div>
          <a className="scroll-cue" href="#profil"><span /> Défiler pour découvrir</a>
        </section>

        <section className="quick-facts" aria-label="En bref">
          <div className="section-wrap facts-inner">
            <div><strong>01</strong><span>Ingénieur grade master<br />en génie mécanique</span></div>
            <div><strong>02</strong><span>Automatisation &<br />outils numériques</span></div>
            <div><strong>03</strong><span>Lauréat Tech4Impact<br />avec Plastikôo</span></div>
            <div><strong>04</strong><span>React & vibe coding<br />pour prototyper vite</span></div>
          </div>
        </section>

        <section className="about section-wrap section-block" id="profil">
          <div className="section-heading">
            <p className="eyebrow">01 — Profil</p>
            <h2>À la croisée des idées<br />et de leur réalisation.</h2>
          </div>
          <div className="about-copy">
            <p>
              Ingénieur en génie mécanique et développement, j’aime passer d’un
              problème concret à une solution qui fonctionne — qu’elle soit
              mécanique, numérique ou les deux.
            </p>
            <p>
              Aujourd’hui, je combine mon expérience en automatisation des
              données avec <strong>React</strong> et le <strong>vibe coding</strong> pour
              créer et tester rapidement des expériences web. J’apporte une
              approche curieuse, pragmatique et orientée impact à chaque projet.
            </p>
            <a className="text-link" href="mailto:yvon14843@gmail.com">
              Échanger avec moi <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="experience section-block" id="parcours">
          <div className="section-wrap">
            <div className="section-heading heading-row">
              <div>
                <p className="eyebrow">02 — Parcours</p>
                <h2>Du terrain aux<br />solutions digitales.</h2>
              </div>
              <p className="heading-aside">Des expériences complémentaires, guidées par la curiosité et l’envie de construire.</p>
            </div>
            <div className="timeline">
              {experiences.map((item, index) => (
                <article className="timeline-item" key={item.role}>
                  <span className="timeline-number">0{index + 1}</span>
                  <div className="timeline-main">
                    <p className="timeline-period">{item.period}</p>
                    <h3>{item.role}</h3>
                    <p className="timeline-company">{item.company}</p>
                    <p className="timeline-detail">{item.detail}</p>
                  </div>
                  <span className="timeline-tag">{item.tag}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="highlight section-wrap section-block">
          <div className="award-mark">✳</div>
          <div>
            <p className="eyebrow">Une aventure qui compte</p>
            <h2>Plastikôo — une idée<br />récompensée pour son impact.</h2>
            <p>
              Co-fondateur du projet, j’ai contribué à une initiative
              d’innovation technologique et sociétale, récompensée par le
              premier prix du concours Tech4Impact d’Orange Summer Challenge
              (national 2024 et international 2025).
            </p>
          </div>
          <span className="award-label">1<sup>er</sup> PRIX<br />TECH4IMPACT</span>
        </section>

        <section className="skills section-block" id="competences">
          <div className="section-wrap skills-layout">
            <div className="section-heading">
              <p className="eyebrow">03 — Compétences</p>
              <h2>Une boîte à outils<br />pluridisciplinaire.</h2>
              <p className="skills-intro">Le bon outil pour le bon problème : du concept au prototype, puis à l’amélioration continue.</p>
            </div>
            <div className="skill-groups">
              {['Web & produit', 'Automatisation', 'Ingénierie'].map((group) => (
                <div className="skill-group" key={group}>
                  <h3>{group}</h3>
                  <div className="skill-list">
                    {skills.filter((skill) => skill.group === group).map((skill) => (
                      <span className={skill.featured ? 'skill-pill is-featured' : 'skill-pill'} key={skill.name}>
                        {skill.featured && <span className="skill-spark">✳</span>}
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="education section-wrap">
          <div>
            <p className="eyebrow">Formation</p>
            <h2>Apprendre, concevoir,<br />faire évoluer.</h2>
          </div>
          <div className="education-items">
            <article>
              <span>2026</span>
              <div><h3>Ingénieur grade master en génie mécanique et développement</h3><p>École Supérieure Polytechnique d’Antananarivo</p></div>
            </article>
            <article>
              <span>2024</span>
              <div><h3>Création de visuels percutants avec Canva</h3><p>Certificat de formation · Orange Digital Center</p></div>
            </article>
          </div>
        </section>

        <section className="contact section-block" id="contact">
          <div className="section-wrap contact-inner">
            <div>
              <p className="eyebrow">04 — Contact</p>
              <h2>Une idée en tête ?<br /><span>Construisons-la.</span></h2>
              <p className="contact-copy">Ouvert aux collaborations, missions et nouvelles opportunités.</p>
            </div>
            <div className="contact-links">
              <a className="contact-email" href="mailto:yvon14843@gmail.com">yvon14843@gmail.com <ArrowIcon /></a>
              <a href="tel:+261344707942">+261 34 47 079 42</a>
              <a className="contact-download" href={cvUrl} target="_blank" rel="noopener noreferrer"><DownloadIcon /> Télécharger mon CV</a>
            </div>
          </div>
          <footer className="section-wrap footer">
            <a className="wordmark" href="#accueil">MH<span>.</span></a>
            <p>© {currentYear} Michel Harrisson Yvon Randriamihaja</p>
            <a href="#accueil">Retour en haut ↑</a>
          </footer>
        </section>
      </main>
    </div>
  )
}

export default App
