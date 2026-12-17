import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './site.css';

function SiteNav({ active = 'About' }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="on about-nav" id="nav">
      <div className="wrap nav">
        <a className="logo" href="/">EGERX<i>.</i></a>
        <div className={`links ${open ? 'open' : ''}`}>
          <a href="/">Home</a>
          <a href="/#services">Services</a>
          <a href="/work" className={active === 'Work' ? 'act' : ''}>Work</a>
          <a href="/about" className={active === 'About' ? 'act' : ''}>About</a>
          <a href="/#process">Process</a>
          <a href="/#contact">Contact</a>
        </div>
        <div className="right">
          <a className="btn pri" href="/#contact">Get a Quote</a>
          <button className="btn ic burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(v => !v)}>☰</button>
        </div>
      </div>
    </nav>
  );
}

function AboutPage() {
  useEffect(() => {
    document.title = 'About the Founder | EGERX';
    const description = 'Meet Sejal Kathane, founder of EGERX — a software developer and freelancer building websites, web apps, and AI automation for businesses worldwide.';
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <SiteNav />
      <div className="about-progress" />
      <header className="about-hero">
        <div className="wrap about-hero-grid">
          <div className="about-hero-copy">
            <span className="mono">The person behind EGERX</span>
            <h1>Ideas deserve to become <em>something real.</em></h1>
            <p>I'm Sejal Kathane — a software developer and freelancer building EGERX as an independent digital development brand. I craft custom websites, web applications, and AI-powered automation that help businesses grow and operate more efficiently.</p>
            <div className="cta">
              <a className="btn pri" href="/#contact">Let's work together →</a>
              <a className="btn" href="/#work">Explore projects</a>
            </div>
            <span className="mono about-location">INDEPENDENT SOFTWARE DEVELOPER · WORKING WORLDWIDE</span>
          </div>
          <div className="about-portrait-wrap" aria-label="Sejal Kathane, Founder of EGERX">
            <div className="about-orbit orbit-one" />
            <div className="about-orbit orbit-two" />
            <div className="about-portrait"><img src="/founder-image.png" alt="Sejal Kathane" style={{width: '160px', height: '160px', borderRadius: '50%', objectFit: 'cover'}} /></div>
            <div className="about-float-card"><i /> Founder of EGERX</div>
            <div className="about-float-note">Build with purpose.<br/>Keep moving forward.</div>
          </div>
        </div>
      </header>

      <section className="about-story">
        <div className="wrap about-story-grid">
          <div>
            <span className="mono">My story</span>
            <h2>A small, focused studio with a <em>direct approach.</em></h2>
          </div>
          <div className="about-copy">
            <p>EGERX started with a simple idea: businesses should be able to access useful, well-made technology without a complicated agency process.</p>
            <p>As a software developer turned freelancer, I work directly with each client — understanding what they need, planning the right solution, building it, and refining it before delivery. That means clear communication and a personal point of contact throughout the project.</p>
            <p>I use modern development tools (React, Node.js, TypeScript, Python) and AI-assisted workflows to work efficiently, while reviewing and polishing the final result with a developer's eye.</p>
          </div>
        </div>
      </section>

      <section className="about-services">
        <div className="wrap">
          <span className="mono">What I work on</span>
          <h2>Turning business needs into <em>digital solutions.</em></h2>
          <div className="about-service-grid">
            <article><span>01</span><h3>Web Development</h3><p>Business websites, landing pages, portfolios and custom web experiences designed around your goals.</p></article>
            <article><span>02</span><h3>AI & Chatbot Automation</h3><p>Chatbots and workflow automation that help handle enquiries and reduce repetitive tasks.</p></article>
          </div>
        </div>
      </section>

      <section className="about-principles">
        <div className="wrap about-principles-grid">
          <div><span className="mono">How I work</span><h2>Good work comes from <em>clarity.</em></h2><p className="sub">Every project starts with understanding the problem, not rushing into features.</p></div>
          <div className="principle-list">
            <div><b>01</b><span><strong>Understand first</strong><small>Learn about your business, audience and goals.</small></span></div>
            <div><b>02</b><span><strong>Keep it practical</strong><small>Recommend what is useful for your project and budget.</small></span></div>
            <div><b>03</b><span><strong>Build with care</strong><small>Focus on usability, performance and reliable functionality.</small></span></div>
            <div><b>04</b><span><strong>Stay connected</strong><small>Communicate clearly from the first discussion to delivery.</small></span></div>
          </div>
        </div>
      </section>

      <section className="about-cta-section">
        <div className="wrap about-cta">
          <span className="mono">Have something in mind?</span>
          <h2>Let's make your next idea <em>happen.</em></h2>
          <p>Share a little about your business or project. We can discuss the scope and work out a solution that fits your needs.</p>
          <a className="btn pri" href="/#contact">Start a conversation →</a>
        </div>
      </section>

      <footer className="about-footer"><div className="wrap">
        <div className="about-footer-top"><a className="logo" href="/">EGERX<i>.</i></a><p>Build smarter. Move forward.</p><a href="mailto:helloegerx@gmail.com">helloegerx@gmail.com ↗</a></div>
        <div className="cp"><span>© 2026 EGERX. All rights reserved.</span><a href="/">Back to home ↑</a></div>
      </div></footer>
    </div>
  );
}

function WorkPage() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    document.title = 'Our Work | EGERX';
    const description = 'Explore website and automation concepts and projects by EGERX.';
    let meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
    fetch('/projects.json').then(r => { if (!r.ok) throw new Error('Could not load projects'); return r.json(); })
      .then(setProjects).catch(() => setProjects([])).finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, []);
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const visible = filter === 'All' ? projects : projects.filter(p => p.category === filter);
  return (
    <div className="work-page">
      <SiteNav active="Work" />
      <div className="work-page-spacer" />
      <header className="work-hero">
        <div className="wrap">
          <span className="mono">EGERX · Selected work</span>
          <h1>Ideas made <em>visible.</em></h1>
          <p>Explore selected website and automation work. This collection will grow as new projects are completed.</p>
          <a className="btn pri" href="/#contact">Have a project in mind? →</a>
        </div>
      </header>
      <main className="work-listing">
        <div className="wrap">
          <div className="work-listing-head">
            <div><span className="mono">Project collection</span><h2>All <em>projects</em></h2></div>
            <span className="work-count">{projects.length.toString().padStart(2, '0')} PROJECTS</span>
          </div>
          {categories.length > 1 && <div className="work-filters" aria-label="Filter projects">
            {categories.map(category => <button key={category} className={`ft ${filter === category ? 'on' : ''}`} onClick={() => setFilter(category)}>{category}</button>)}
          </div>}
          {loading ? <p className="work-status">Loading projects…</p> : visible.length ? <div className="project-grid work-all-grid">
            {visible.map((project, i) => {
              const coverStyle = project.cover?.startsWith('/') ? { backgroundImage: `url(${project.cover})`, backgroundSize: 'cover', backgroundPosition: 'center' } : { '--cover': project.cover || 'linear-gradient(135deg,#2F4F68,#131B2B)' };
              return <article className="project-card rv" style={{'--d': `${Math.min(i, 5) * 0.08}s`}} key={project.id || project.title}>
                <div className="project-cover" style={coverStyle}><span>{project.type || 'Project'}</span><b>{String(i + 1).padStart(2, '0')}</b></div>
                <div className="project-info"><span className="mono">{project.category || 'Digital project'}</span><h3>{project.title}</h3><p>{project.description}</p>
                  <div className="project-tags">{(project.tags || []).map(tag => <i key={tag}>{tag}</i>)}</div>
                  <a className="project-link" href={project.url || '/#contact'} target={project.url ? '_blank' : undefined} rel={project.url ? 'noopener noreferrer' : undefined}>{project.url ? 'View project' : 'Discuss a similar project'} <b>↗</b></a>
                </div>
              </article>;
            })}
          </div> : <div className="project-empty work-empty"><span className="mono">More projects coming</span><h3>Every project starts with an idea.</h3><p>New work will appear here as it is completed. If you have something in mind, let's talk about it.</p><a className="btn pri" href="/#contact">Start a project →</a></div>}
        </div>
      </main>
      <section className="work-bottom-cta"><div className="wrap"><span className="mono">Have an idea?</span><h2>Let's build something <em>useful.</em></h2><a className="btn pri" href="/#contact">Start a conversation →</a></div></section>
      <footer className="about-footer"><div className="wrap"><div className="about-footer-top"><a className="logo" href="/">EGERX<i>.</i></a><p>Build smarter. Move forward.</p><a href="mailto:helloegerx@gmail.com">helloegerx@gmail.com ↗</a></div><div className="cp"><span>© 2026 EGERX. All rights reserved.</span><a href="/">Back to home ↑</a></div></div></footer>
    </div>
  );
}

function HomePage() {
  const host = useRef(null);
  useEffect(() => {
    document.title = 'EGERX | Web & AI Automation Studio';
    let cancelled = false;
    let script;
    fetch('/site-content.html')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load website content.');
        return response.text();
      })
      .then((markup) => {
        if (cancelled || !host.current) return;
        host.current.innerHTML = markup;
        script = document.createElement('script');
        script.src = '/js/main.js';
        script.defer = true;
        document.body.appendChild(script);
      })
      .catch((error) => {
        if (host.current) host.current.innerHTML = `<p style="color:#D4EBE3;padding:2rem">${error.message}</p>`;
      });
    return () => {
      cancelled = true;
      if (script?.parentNode) script.parentNode.removeChild(script);
    };
  }, []);
  return <main ref={host} />;
}

function App() {
  const path = window.location.pathname;
  if (/^\/about\/?$/.test(path)) return <AboutPage />;
  if (/^\/work\/?$/.test(path)) return <WorkPage />;
  return <HomePage />;
}

createRoot(document.getElementById('root')).render(<App />);
