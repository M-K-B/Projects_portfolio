import { useEffect, useRef, useState } from 'react';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import PixelJourney from './PixelJourney';
import { createPixelScene } from './pixelScene';
import ProjectLibrary from './ProjectLibrary';
import ThemeSelect from './ThemeSelect';
import portrait from './assets/cartoon-michael.webp';
import smallPortrait from './assets/previews/portrait.webp';
import portraitMotion from './assets/cartoon-michael-animation.webp';
import './App.css';

const skills = [
  ['Programming languages', [['TypeScript','typescript','#3178c6'], ['JavaScript','javascript','#e1b420'], ['Python','python','#3776ab'], ['C#','csharp','#9951c4']]],
  ['Cloud & hosting', [['Cloudflare','cloudflare','#f48120'], ['Vercel','vercel','var(--ink)'], ['Supabase','supabase','#3ecf8e'], ['Convex','convex','#ef6b39'], ['GitHub Pages','github','var(--ink)']]],
  ['CI/CD', [['GitHub Actions','githubactions','#2088ff']]],
  ['Containers', [['Docker','docker','#2496ed']]],
];

function Masthead() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const progress = useRef(null);
  const sections = { journey: 'Experience', projects: 'Work', about: 'About', skills: 'Skills', contact: 'Contact' };
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('main section, #skills'));
    function update() {
      progress.current.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
      const current = targets.filter(el => el.getBoundingClientRect().top <= innerHeight * 0.35).pop();
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const hash = location.hash.slice(1);
      const profileLink = hash === 'about' || hash === 'skills';
      if (bottom && hash === 'contact') setActive('contact');
      else if (profileLink && ['skills', 'about'].includes(current?.id)) setActive(hash);
      else setActive(bottom ? 'contact' : current?.id);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);
  return (
    <header className="masthead" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        menu.current.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="reading-progress" ref={progress} />
      <div className="wrap">
        <a className="brand" href="#hero" aria-label="mb. Michael Bradshaw home" onClick={() => setOpen(false)}>
          <span className="monogram" aria-hidden="true">
            mb.
          </span>
          <span>Michael Bradshaw</span>
        </a>
        <button className="menu-button" ref={menu} aria-controls="navigation" aria-expanded={open}
          onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="navigation" data-open={open} aria-label="Main navigation">
          {Object.entries(sections).map(([id, label]) => {
            return <a key={id} href={`#${id}`} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>{label}</a>;
          })}
        </nav>
        <ThemeSelect />
      </div>
    </header>
  );
}

function Introduction() {
  return (
    <section id="hero" className="introduction" aria-labelledby="intro-title">
      <div className="wrap intro-spread">
        <div className="intro-copy">
          <p className="eyebrow">
            South London <span className="separator">/</span> UK
          </p>
          <h1 id="intro-title">
            Michael
            <br />
            <em>Bradshaw.</em>
          </h1>
          <p className="lede">
            <strong>Country Software Engineer at IKEA</strong>
            I went from resolving customer issues at the returns desk to building software for the UK and Ireland market.
          </p>
          <div className="intro-links">
            <a className="action" href="#projects">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#journey">
              My journey
            </a>
            <a className="text-link" href={`${import.meta.env.BASE_URL}Michael-Bradshaw-CV.pdf`} download>Download CV ↓</a>
          </div>
        </div>
        <figure className="portrait">
          <picture>
            <source media="(max-width: 520px)" srcSet={smallPortrait} />
            <source media="(prefers-reduced-motion: reduce), (max-width: 720px)" srcSet={portrait} />
            <img
              src={portraitMotion}
              width="640"
              height="960"
              fetchPriority="high"
              alt="Illustrated portrait of Michael Bradshaw in a black hoodie"
            />
          </picture>
          <figcaption>
            <a href="https://github.com/M-K-B">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/michael-bradshaw-dev/">LinkedIn ↗</a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Profile() {
  return (
    <section id="about" className="profile">
      <div className="wrap profile-grid">
        <div className="bio">
          <p className="eyebrow">About me</p>
          <h2>From the returns desk to writing software.</h2>
          <p>
            At IKEA, I went from helping customers at the returns desk to coordinating deliveries.
            I tracked failed deliveries in Excel and built workflows in Power Automate.
          </p>
          <p>
            That experience shapes how I build software today. With NetCase, for example, I thought
            about both sides of a delivery: the person answering a customer’s question and the driver out on the road.
          </p>
          <div className="credentials">
            <span>
              <strong>2:1</strong> BSc Computing
            </span>
            <span>
              <strong>2024</strong> Graduation
            </span>
          </div>
          <aside className="currently">
            <h3>Currently</h3>
            <dl>
              <div><dt>Working at</dt><dd>IKEA · UK &amp; Ireland</dd></div>
              <div><dt>Based in</dt><dd>South London</dd></div>
              <div><dt>Building</dt><dd>Mobile apps and full-stack tools</dd></div>
              <div><dt>Sharing</dt><dd><a href="https://www.youtube.com/@MichaelBradshaw">Development videos on YouTube ↗</a></dd></div>
              <div><dt>Interests</dt><dd>Strength training and technology</dd></div>
            </dl>
          </aside>
        </div>
        <div id="skills" className="skills">
          <h2>Technical skills.</h2>
          <dl>
            {skills.map(([category, tools]) => (
              <div key={category}>
              <dt>{category}</dt>
              <dd>{tools.map(([name, icon, colour]) => (
                <span key={icon} style={{'--brand': colour}}>
                  <svg width="21" height="21" aria-hidden="true"><use href={`${import.meta.env.BASE_URL}skills.svg#${icon}`} /></svg>
                  {name}
                </span>
              ))}</dd>
              </div>
            ))}
          </dl>
          <aside className="engineering">
            <h3>How I build</h3>
            <p><a href="#netcase">NetCase</a> uses SignalR to send driver positions to dispatch as they change. PostgreSQL stores the case records.</p>
            <p><a href="#hutano">Hutano</a> reads workouts saved in Lift Log through a shared Convex backend, so a session only needs logging once.</p>
            <p><a href="#rightbudget">RightBudget</a> turns a bank balance into a spending allowance by accounting for bills due before payday.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}

function SignOff() {
  const canvas = useRef(null);
  useEffect(() => {
    const context = canvas.current.getContext('2d');
    if (!context) return;
    context.translate(-46, -47);
    const draw = createPixelScene(context);
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      draw('signoff', 0);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const start = performance.now();
      timer = setInterval(() => {
        const seconds = (performance.now() - start) / 1000;
        draw('signoff', seconds);
        if (seconds >= 3) clearInterval(timer);
      }, 1000 / 12);
    });
    observer.observe(canvas.current);
    return () => {
      context.resetTransform();
      clearInterval(timer);
      observer.disconnect();
    };
  }, []);
  return <canvas className="signoff" width="68" height="53" ref={canvas} aria-hidden="true" />;
}

function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email');
  const email = 'michael.bradshaw00@icloud.com';
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyLabel('Email copied');
    } catch {
      setCopyLabel(email);
    }
  }
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>
            Let’s <em>talk.</em>
          </h2>
          <p>Curious about a project or want to talk software engineering? I’d love to hear from you.</p>
          <a className="action" href={`mailto:${email}`}>
            {email} ↗
          </a>
          <button className="text-link" onClick={copyEmail} aria-live="polite">{copyLabel}</button>
          <a className="text-link" href={`${import.meta.env.BASE_URL}Michael-Bradshaw-CV.pdf`} download>Download CV (PDF) ↓</a>
        </div>
        <p className="print-only">{email} · github.com/M-K-B · South London, UK</p>
        <div className="channels">
          {[
            ['GitHub', 'github.com/M-K-B'],
            ['LinkedIn', 'www.linkedin.com/in/michael-bradshaw-dev/'],
            ['YouTube', 'www.youtube.com/@MichaelBradshaw'],
          ].map(([name, url]) => (
            <a key={name} href={`https://${url}`} target="_blank" rel="noreferrer">
              {name}
              <span>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Masthead />
      <main id="main">
        <Introduction />
        <PixelJourney />
        <ProjectLibrary />
        <Profile />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <div>
            <span>© {new Date().getFullYear()} Michael Bradshaw</span>
            <small className="footer-note">The views and projects shared here are my own and do not represent my employer.</small>
            <small className="footer-note">This website was updated with AI.</small>
          </div>
          <SignOff />
          <a href="#hero">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
