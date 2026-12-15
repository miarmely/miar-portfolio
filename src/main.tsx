import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const projects = [
  {
    id: '01',
    name: 'Microsoft Teams Integration',
    kind: 'ENTERPRISE / INTEGRATION',
    desc: 'Centralized messaging, synchronization and permission-based access through Microsoft Graph.',
    tech: [
      '.NET',
      'Graph API',
      'PostgreSQL',
      'MinIO'
    ],
    symbol: '↔',
    type: 'enterprise'
  },
  {
    id: '02',
    name: 'Production Tracking Worker',
    kind: 'ENTERPRISE / EVENT-DRIVEN',
    desc: 'Reliable asynchronous event processing, operation monitoring and automated notifications.',
    tech: [
      'RabbitMQ',
      'Dapper',
      'Outbox',
      'Docker'
    ],
    symbol: '⌘',
    type: 'enterprise'
  },
  {
    id: '03',
    name: 'University Accreditation Platform',
    kind: 'PRODUCTION / EDUCATION',
    desc: 'Academic assessment platform serving approximately 100 academic staff and processing over one million records.',
    tech: ['ASP.NET Core', 'SQL Server', 'ETL'],
    symbol: '▤',
    type: 'enterprise',
    url: 'https://mudek.bandirma.edu.tr'
  },
  {
    id: '04',
    name: 'Sıfır Sekiz',
    kind: 'PERSONAL / IN DEVELOPMENT',
    desc: 'A mobile-first platform for discovering Artvin through photography and video.',
    tech: [
      'React',
      'TypeScript',
      'Vite',
      '.NET'
    ],
    symbol: '△',
    type: 'personal',
    url: 'https://sifirsekiz.com'
  },
  {
    id: '05',
    name: 'Miar Talk',
    kind: 'PERSONAL / IN DEVELOPMENT',
    desc: 'Experimental push-to-talk voice communication connecting browsers and embedded hardware.',
    tech: ['WebSockets', 'ESP32', 'Audio'],
    symbol: '≋',
    type: 'personal'
  },
  {
    id: '06',
    name: 'Real-Time Video Processing',
    kind: 'OPEN SOURCE / COMPUTER VISION',
    desc: 'A multithreaded producer-consumer pipeline for real-time face detection.',
    tech: ['C#', 'OpenCV', 'Parallelism'],
    symbol: '◎',
    type: 'personal',
    url: 'https://github.com/miarmely/parallel-video-processing'
  }
];
const skills = [
  ['01', 'Backend', 'C# · .NET · Node.js · REST APIs'],
  ['02', 'Data engineering', 'PostgreSQL · SQL Server · MongoDB · ETL'],
  ['03', 'Distributed systems', 'RabbitMQ · Outbox · Redis · Idempotency'],
  ['04', 'Infrastructure', 'Docker · Linux · Nginx · MinIO'],
  ['05', 'Frontend', 'React · TypeScript · Vite'],
  ['06', 'Computer vision', 'Python · OpenCV · YOLO']
];

function App() {
  const [filter, setFilter] = useState('all');
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting)
        setActive(e.target.id);
    }), {
      rootMargin: '-25% 0px -55% 0px'
    });
    document.querySelectorAll('main section[id]').forEach(e => observer.observe(e));
    return () => observer.disconnect();
  }, []);

  return <>
    <a className="skip" href="#home">Skip to content</a>

    <header>
      <nav className="shell nav">
        <a className="brand" href="#home">
          <img src="/favicon.png" width="50" height="50" />

          <span>
            MIARMELY
            {/* <span className="muted"> / ENGINEERING</span> */}
          </span>
        </a>
        <button className="menu" aria-expanded={menu} aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>☰</button>
        <div className={'navlinks ' + (menu ? 'open' : '')}>
          {[
            'home',
            'work',
            'expertise',
            'about',
            'contact'
          ].map(n => <a key={n} className={active === n ? 'active' : ''} href={'#' + n} onClick={() => setMenu(false)}>
            {n}
          </a>)}
        </div>
        <a className="navcta" href="https://github.com/miarmely" target="_blank" rel="noreferrer">GitHub ↗</a>
      </nav>
    </header>

    <main>
      <section id="home" className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><i /> SOFTWARE ENGINEER / TÜRKİYE</div>
          <h1>Engineering<br />beyond <em>code.</em></h1>
          <p className="intro">I'm <strong>Mert Akdemir.</strong> I build reliable backend systems, efficient databases and distributed software that works in the real world.</p>
          <div className="actions">
            <a className="primary" href="#work">Explore my work <span>↘</span></a>
            <a className="secondary" href="#contact">Get in touch ↗</a>
          </div>
          <div className="hero-foot">
            <span>01 / BACKEND</span>
            <span>02 / DATA</span>
            <span>03 / SYSTEMS</span>
          </div>
        </div>
        <div className="portrait">
          <div className="orbit orbit1" />
          <div className="orbit orbit2" />
          <div className="orbit orbit3" />
          <div className="node n1">.NET</div>
          <div className="node n2">SQL</div>
          <div className="node n3">MQ</div>
          <div className="node n4">API</div>
          <img src="/assets/avatar.webp" alt="Illustrated portrait of Mert Akdemir" fetchPriority="high" />
          <div className="portrait-label">
            <span>MIAR / 001</span>
            <strong>MERT AKDEMIR</strong>
            <span>DESIGNED WITH PURPOSE.</span>
          </div>
        </div>
      </section>
      <div className="shell metrics">
        {[
          ['2+', 'Years of experience'],
          ['3.80', 'Academic GPA / 4.00'],
          ['3×', 'Department valedictorian'],
          ['1M+', 'Database records']
        ].map(([v, l]) => <div key={l}>
          <strong>
            {v}
          </strong>
          <span>
            {l}
          </span>
        </div>)}
      </div>
      <section id="work" className="shell section">
        <div className="section-head">
          <div>
            <div className="eyebrow">01 / SELECTED WORK</div>
            <h2>Built for <em>impact.</em></h2>
          </div>
          <div className="filters" aria-label="Filter projects">
            {['all', 'enterprise', 'personal'].map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f}
            </button>)}
          </div>
        </div>
        <div className="project-grid">
          {projects.filter(p => filter === 'all' || p.type === filter).map(p => <article className="project" key={p.id}>
            <div className="project-art">
              <span className="index">PROJECT / {p.id}</span>
              <div className="art-grid" />
              <span className="symbol">
                {p.symbol}
              </span>
              <span className="art-status">
                {p.type === 'enterprise' ? 'SYSTEM' : 'LAB'}
              </span>
            </div>
            <div className="project-body">
              <div className="eyebrow">
                {p.kind}
              </div>
              <h3>
                {p.name}
              </h3>
              <p>
                {p.desc}
              </p>
              <div className="tags">
                {p.tech.map(t => <span key={t}>
                  {t}
                </span>)}
              </div>
              {p.url && <a className="project-link" href={p.url} target="_blank" rel="noreferrer">Explore project ↗</a>}
            </div>
          </article>)}
        </div>
      </section>
      <section id="expertise" className="shell section">
        <div className="eyebrow">02 / TECHNICAL EXPERTISE</div>
        <h2>Systems thinking.<br /><em>End to end.</em></h2>
        <div className="expert-grid">
          {skills.map(([n, t, d]) => <article key={n}>
            <span className="number">/{n}</span>
            <h3>
              {t}
            </h3>
            <p>
              {d}
            </p>
          </article>)}
        </div>
      </section>
      <section id="about" className="shell section about">
        <div>
          <div className="eyebrow">03 / THE ENGINEER</div>
          <h2>Curiosity meets<br /><em>discipline.</em></h2>
        </div>
        <div>
          <p>Computer Engineering graduate with over two years of professional software development experience. My work focuses on the intersection of backend architecture, data engineering and production reliability.</p>
          <p>I enjoy building products from the ground up — from database models and event-driven services to the interfaces people interact with.</p>
          <div className="award">
            <span>✦</span>
            <div>
              <strong>TEKNOFEST — 1st place</strong>
              <small>International Free Mission UAV Competition</small>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="shell section contact">
        <div className="eyebrow">04 / CONNECT</div>
        <h2>Let's build<br /><em>something meaningful.</em></h2>
        <p>Open to engineering opportunities and meaningful collaborations.</p>
        <div className="actions">
          <a className="primary" href="mailto:mert.akdemir.info@gmail.com">Send an email ↗</a>
          <button className="secondary" onClick={async () => {
            try {
              await navigator.clipboard.writeText('mert.akdemir.info@gmail.com');
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            }
            catch {
              setCopied(false);
            }
          }}>
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <a className="secondary" href="https://www.linkedin.com/in/mert-akdemir-9ab015376/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </div>
        <span role="status" className="sr">
          {copied ? 'Email copied' : ''}
        </span>
      </section>
    </main>

    <footer className="shell">
      <span>© {new Date().getFullYear()} Mert Akdemir</span>
      <span>ENGINEERED FOR RELIABILITY.</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  </>;
}
;
createRoot(document.getElementById('root')!).render(<React.StrictMode>
  <App />
</React.StrictMode>);
