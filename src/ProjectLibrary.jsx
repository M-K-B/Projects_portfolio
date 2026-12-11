import { useRef, useState } from 'react';
import { projects } from './projects';

const screenshotNames = {
  RightBudget: ['Overview', 'Spending', 'Bills', 'Debt'],
  'Lift Log': ['105 kg barbell', 'Session recap', 'Estimated max & records', 'Session history', 'Saved routines'],
  'Cal Note': ['Today’s diary', 'Log a meal', '7-day intake trends'],
  NetCase: ['Route planning', 'Cases', 'Team', 'Driver tracking'],
  Hutano: ['Weekly distance & steps', 'Saved GPS routes', 'Activity log', 'Workout sets'],
  '.NET MAUI Parking App': ['Active parking timer · demo', 'Parking availability · demo'],
};

export default function ProjectLibrary() {
  const [zoomed, setZoomed] = useState(null);
  const [shot, setShot] = useState(0);
  const dialog = useRef(null);
  const names = screenshotNames[zoomed?.title];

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
        <div className="project-mosaic">
          {projects.map((project, index) => (
            <article
              key={project.title}
              id={project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-/, '')}
              className={`project-file tile-${project.tile ?? 'compact'}`}
              aria-label={project.title}
            >
              <header>
                <p className="micro">
                  <span className="folio-index">{String(index + 1).padStart(2, '0')}</span>
                  {project.tile === 'lead' ? 'Featured project' : project.type}
                  {project.sampleData && ' · Sample data'}
                </p>
                <h3>{project.title}</h3>
                {project.status && (
                  <span className="project-status" data-status={project.status}>
                    {project.status}{project.deployment && ` · ${project.deployment}`}
                  </span>
                )}
              </header>
              {project.screenshots && (
                <div
                  className={`gallery ${project.media === 'grid' ? 'landscape' : ''}`}
                  role="region"
                  aria-label={`${project.title} screenshot gallery`}
                >
                  {project.screenshots.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => {
                        setZoomed(project);
                        setShot(i);
                        dialog.current.showModal();
                      }}
                      aria-label={`Enlarge ${project.title}: ${screenshotNames[project.title][i]}`}
                    >
                      <img src={src} alt="" loading="lazy" />
                      <span className="micro">
                        {String(i + 1).padStart(2, '0')} / {screenshotNames[project.title][i]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
              <div className="file-body">
                <p>{project.description}</p>
                <ul className="tags" aria-label="Technologies">
                  {project.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <div className="links">
                  {project.liveUrl && (
                    <a className="action small" href={project.liveUrl} target="_blank" rel="noreferrer">
                      Open live site ↗
                    </a>
                  )}
                  {project.demoUrl && (
                    <a className="action small" href={project.demoUrl} target="_blank" rel="noreferrer">
                      Watch demo ↗
                    </a>
                  )}
                  {project.codeUrls?.map((link) => (
                    <a className="text-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">
                      {link.label} profile ↗
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        className="shot-dialog"
        ref={dialog}
        aria-label={`${zoomed?.title ?? 'Project'} screenshot viewer`}
        onClose={() => setZoomed(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        {zoomed && (
          <>
            <div className="viewer-bar">
              <span className="micro">
                {zoomed.title} / {names[shot]}
              </span>
              <button type="button" onClick={() => dialog.current.close()}>
                Close ×
              </button>
            </div>
            <img src={zoomed.screenshots[shot]} alt={`${zoomed.title}: ${names[shot]}`} />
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
