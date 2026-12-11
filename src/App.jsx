import PixelJourney from './PixelJourney';
import ProjectLibrary from './ProjectLibrary';
import ThemeSelect from './ThemeSelect';
import portrait from './assets/cartoon-michael.webp';
import portraitMotion from './assets/cartoon-michael-animation.webp';
import './App.css';

const skills = [
  ['Web', 'I use React to build the case management and route planning screens in NetCase.'],
  ['Mobile', 'I use React Native and Expo to build the workout log in Lift Log and the food diary in Cal Note.'],
];

function Masthead() {
  return (
    <header className="masthead">
      <div className="wrap">
        <a className="brand" href="#hero" aria-label="Michael Bradshaw home">
          <span className="monogram" aria-hidden="true">
            mb.
          </span>
          <span>Michael Bradshaw</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#journey">Experience</a>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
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
            Software engineer <span className="separator">/</span> South London
          </p>
          <h1 id="intro-title">
            Michael
            <br />
            <em>Bradshaw.</em>
          </h1>
          <p className="lede">
            I’m a Country Software Engineer at IKEA, building for the UK &amp; Ireland market. Outside work, I
            make mobile apps and web tools for everyday tasks.
          </p>
          <div className="intro-links">
            <a className="action" href="#projects">
              View my work <span aria-hidden="true">↓</span>
            </a>
            <a className="text-link" href="#journey">
              My career in motion
            </a>
          </div>
        </div>
        <figure className="portrait">
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={portrait} />
            <img
              src={portraitMotion}
              width="640"
              height="960"
              fetchPriority="high"
              alt="Illustrated portrait of Michael Bradshaw in a black hoodie"
            />
          </picture>
          <figcaption>
            <span>Michael Bradshaw</span>
            <span>London, UK</span>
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
          <h2>A service background.</h2>
          <p>
            I’m Michael Bradshaw, a Computing graduate from Coventry University, based in South London. I
            worked on the Thames and at IKEA’s service desk while studying for my degree.
          </p>
          <p>
            Now I build software for IKEA’s UK &amp; Ireland market. Outside work I build mobile apps and
            full-stack projects, and share what I’m learning on YouTube and TikTok.
          </p>
          <div className="credentials">
            <span>
              <strong>2:1</strong> BSc Computing
            </span>
            <span>
              <strong>2024</strong> Graduation
            </span>
          </div>
        </div>
        <div id="skills" className="skills">
          <p className="eyebrow">Practice</p>
          <h2>How I use TypeScript.</h2>
          <dl>
            {skills.map(([name, items]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>
            Say hello<span>.</span>
          </h2>
          <p>Have a question about a project, or want to talk shop?</p>
          <a className="action" href="mailto:michael.bradshaw00@icloud.com">
            Email Michael ↗
          </a>
        </div>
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
            <small className="footer-note">This website was updated with AI.</small>
          </div>
          <a href="#hero">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
