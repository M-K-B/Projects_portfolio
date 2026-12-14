import { Fragment, useRef, useState } from 'react';
import { projects } from './projects';
import { Barbell, Budget, Currency, ConnectedApps, Dispatch } from './ProjectDemos';

const deliverySteps = [
  'Plan delivery stops by postcode on a single map.',
  'Review each customer’s case and the delivery details.',
  'Coordinate the dispatch team and see who’s available.',
  'Follow drivers on Mapbox as SignalR delivers GPS updates.',
];

const screenshotNames = {
  RightBudget: ['Overview', 'Spending', 'Bills', 'Debt'],
  'Lift Log': ['105 kg barbell', 'Session recap', 'Estimated max & records', 'Session history', 'Saved routines'],
  'Cal Note': ['Today’s diary', 'Log a meal', '7-day intake trends'],
  NetCase: ['Route planning', 'Cases', 'Team', 'Driver tracking'],
  Hutano: ['Weekly distance & steps', 'Saved GPS routes', 'Activity log', 'Workout sets'],
  '.NET MAUI Parking App': ['Active parking timer · demo', 'Parking availability · demo'],
};

const projectId = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '');
const mark = title => `${import.meta.env.BASE_URL}marks/${projectId(title)}.svg`;
const shortNames = { 'RESTful Currency API': 'Currency API', '.NET MAUI Parking App': 'Parking', 'Heart Rate Sensor': 'Heart sensor' };

// Match original filenames before Vite adds content hashes to the URLs.
const originals = import.meta.glob(['./assets/mobile/*.webp', './assets/netcase-demo-*.webp'], { eager: true, import: 'default' });
const previews = import.meta.glob('./assets/previews/*.webp', { eager: true, import: 'default' });
const previewFor = new Map(Object.entries(originals).map(([path, url]) => [
  url, previews[`./assets/previews/${path.split('/').pop()}`],
]));

function imageDimensions(project, index) {
  if (project.media === 'grid') return [1440, index === 1 || index === 2 ? 520 : 900];
  if (project.tile === 'tall') return [900, 1957];
  if (!project.tile) return [416, 924];
  return [1206, 2622];
}

export default function ProjectLibrary() {
  const [zoomed, setZoomed] = useState(null);
  const [shot, setShot] = useState(0);
  const dialog = useRef(null);
  const touch = useRef(null);
  const names = screenshotNames[zoomed?.title];
  function move(step) {
    setShot(current => Math.max(0, Math.min(names.length - 1, current + step)));
  }

  return (
    <section id="projects" className="library">
      <div className="wrap">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2>Selected work.</h2>
          </div>
          <p>
            Eight projects across mobile, web and hardware, from a budgeting app to delivery logistics
            software.
          </p>
        </header>
        <nav className="project-index" aria-label="Jump to a project">
          {projects.map(({title}) => (
            <a key={title} href={`#${projectId(title)}`}>
              <img src={mark(title)} alt="" width="24" height="24" />
              {shortNames[title] || title}
            </a>
          ))}
        </nav>
        <div className="project-mosaic">
          {projects.map((project, index) => (
            <Fragment key={project.title}>
            {project.tile === 'tall' && <h3 className="tier">Mobile products</h3>}
            {project.title === 'RESTful Currency API' && <h3 className="tier">Other projects</h3>}
            <article
              id={projectId(project.title)}
              className={`project-file tile-${project.tile ?? 'compact'}`}
              aria-label={project.title}
            >
              <header>
                <p className="micro">
                  <span className="folio-index">{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                  {project.tile === 'lead' ? 'Featured project' : project.type}
                  {project.sampleData && ' · Preview with sample data'}
                </p>
                <h3><img src={mark(project.title)} alt="" width="54" height="54" />{project.title}</h3>
                <p className="summary">{project.description}</p>
                {project.liveUrl && <a className="action" href={project.liveUrl} target="_blank" rel="noreferrer">Visit live site ↗</a>}
                {project.status && (
                  <span className="project-status" data-status={project.status}>
                    {project.status}{project.deployment && ` · ${project.deployment}`}
                  </span>
                )}
              </header>
              {project.title === 'Heart Rate Sensor' && (
                <figure className="sensor">
                  <figcaption className="micro">Optical sensing · Illustration</figcaption>
                  <svg viewBox="0 0 280 120" aria-hidden="true">
                    <defs>
                      <pattern id="sensor-grid" width="14" height="14" patternUnits="userSpaceOnUse">
                        <path d="M14 0H0V14" fill="none" stroke="currentColor" opacity=".2" />
                      </pattern>
                    </defs>
                    <rect width="280" height="120" fill="url(#sensor-grid)" />
                    {[0, 70, 140, 210].map(x => <path key={x} transform={`translate(${x})`}
                      d="M0 95C12 95 10 20 22 20S33 72 40 65Q49 51 53 65T70 95"
                      fill="none" stroke="currentColor" strokeWidth="2.5" />)}
                  </svg>
                  <p>Changes in light intensity</p>
                  <p>APDS-9008 sensor</p>
                  <p>Arduino · Pulse calculation</p>
                </figure>
              )}
              {project.screenshots && (
                <div
                  className={`gallery ${project.media === 'grid' ? 'landscape' : ''}`}
                  role="region"
                  aria-label={`${project.title} screenshot gallery`}
                >
                  {project.screenshots.map((src, i) => {
                    const [width, height] = imageDimensions(project, i);
                    return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => {
                        setZoomed(project);
                        setShot(i);
                        dialog.current.showModal();
                      }}
                    >
                      {project.liveUrl && i === 0 && <span className="browser-strip">netcase.michaelbradshaw.dev</span>}
                      <img src={previewFor.get(src) || src} alt="" width={width} height={height}
                        srcSet={project.liveUrl && !i ? `${previewFor.get(src)} 680w, ${src} 1440w` : undefined}
                        sizes={project.liveUrl && !i ? '(max-width: 620px) 80vw, 1050px' : undefined}
                        loading="lazy" decoding="async" />
                      <span className="shot-title">{screenshotNames[project.title][i]}</span>
                      {project.liveUrl && <span className="shot-detail">{deliverySteps[i]}</span>}
                      <span className="visually-hidden">Enlarge {project.title} screenshot {i+1} of {project.screenshots.length}</span>
                    </button>
                    );
                  })}
                </div>
              )}
              <div className="file-body">
                {project.tile === 'lead' && <Dispatch />}
                {project.title === 'Lift Log' && <Barbell />}
                {project.title === 'RightBudget' && <Budget />}
                {project.title === 'RESTful Currency API' && <Currency />}
                {project.title === 'Hutano' && <ConnectedApps />}
                <ul className="tags" aria-label="Technologies">
                  {project.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="links">
                  {project.demoUrl && (
                    <a className="action small" href={project.demoUrl} target="_blank" rel="noreferrer">
                      Watch demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
            </Fragment>
          ))}
        </div>
      </div>
      <dialog
        className="shot-dialog"
        ref={dialog}
        aria-label={`${zoomed?.title ?? 'Project'} screenshot viewer`}
        onClose={() => setZoomed(null)}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft') move(-1);
          if (e.key === 'ArrowRight') move(1);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {zoomed && (
          <>
            <div className="viewer-bar">
              <span className="micro" aria-live="polite">
                {zoomed.title} / {names[shot]}
              </span>
              <button type="button" onClick={() => dialog.current.close()}>
                Close ×
              </button>
            </div>
            <img src={zoomed.screenshots[shot]} alt={`${zoomed.title}: ${names[shot]}`}
              onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
              onTouchEnd={e => {
                if (!touch.current) return;
                const end = e.changedTouches[0];
                const dx = end.clientX - touch.current.clientX;
                if (Math.abs(dx) > Math.max(50, Math.abs(end.clientY - touch.current.clientY))) move(dx < 0 ? 1 : -1);
                touch.current = null;
              }} />
            <div className="viewer-bar">
              <button type="button" disabled={shot === 0} onClick={() => setShot(shot - 1)}>
                ← Previous
              </button>
              <span className="micro">
                {shot + 1} / {names.length}
              </span>
              <button type="button" disabled={shot === names.length - 1} onClick={() => setShot(shot + 1)}>
                Next →
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
