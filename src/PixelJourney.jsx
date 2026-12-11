import { useEffect, useRef, useState } from 'react';
import { createPixelScene, sceneDuration } from './pixelScene';
import { graduationStill } from './graduationScene';

const scenes = {
  river: {
    period: '2018–2022',
    title: 'Customer Service Assistant',
    org: 'Uber Boat',
    story: 'I guided passengers on board and radioed fleet control to keep boats running on time.',
  },
  desk: {
    period: '2022–2023',
    title: 'Customer Service Relations',
    org: 'IKEA',
    story: 'I processed returns and refunds and answered questions about deliveries and spare parts.',
  },
  collect: {
    period: '2024–2026',
    title: 'Customer Resolution Specialist',
    org: 'IKEA',
    story: 'I coordinated collections and deliveries, tracked failed deliveries in Excel and built workflows in Power Automate. I sent spare parts via Royal Mail and IKEA vans and helped out in recovery, returns and checkouts.',
  },
  code: {
    period: 'Present',
    title: 'Country Software Engineer',
    org: 'IKEA',
    story: 'As a Country Software Engineer at IKEA, I build software for the UK and Ireland market.',
  },
  study: {
    period: '2020–2024',
    title: 'BSc Computing',
    org: 'Coventry University',
    story: 'I studied Computing alongside my customer service roles at Uber Boat and IKEA.',
  },
  grad: {
    period: '2024',
    title: 'Graduation',
    org: 'Coventry University',
    story: 'I graduated from Coventry University with a 2:1 in Computing.',
  },
};
const employment = ['river', 'desk', 'collect', 'code'];
const education = ['study', 'grad'];
const sequence = ['river', 'study', 'desk', 'grad', 'collect', 'code'];
const adjacent = (id, step) => sequence[(sequence.indexOf(id) + step + sequence.length) % sequence.length];

export default function PixelJourney() {
  const [selected, setSelected] = useState('river');
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(!reduced);
  const [visible, setVisible] = useState(false);
  const canvas = useRef(null);
  const renderer = useRef(null);
  const clock = useRef({ scene: 'river', time: 0 });
  const scene = scenes[selected];

  useEffect(() => {
    const pref = matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setReduced(pref.matches);
      if (pref.matches) setPlaying(false);
    };
    pref.addEventListener('change', onChange);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(canvas.current);
    const context = canvas.current.getContext('2d');
    if (context) renderer.current = createPixelScene(context);
    return () => {
      pref.removeEventListener('change', onChange);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const state = clock.current;
    if (state.scene !== selected) Object.assign(state, { scene: selected, time: 0 });
    const still = { collect: 11, grad: graduationStill }[selected] ?? 2;
    const paint = () => renderer.current?.(selected, reduced ? still : state.time);
    paint();
    if (!playing || !visible) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (!document.hidden) state.time += Math.min((now - last) / 1000, 0.15);
      last = now;
      if (state.time >= sceneDuration(selected)) setSelected(adjacent(selected, 1));
      else paint();
    }, 1000 / 12);
    return () => clearInterval(timer);
  }, [selected, playing, reduced, visible]);

  function entry(key) {
    const item = scenes[key];
    return (
      <button
        type="button"
        key={key}
        className="timeline-entry"
        aria-pressed={selected === key}
        onClick={() => setSelected(key)}
      >
        <span className="date">{item.period}</span>
        <strong>{item.title}</strong>
      </button>
    );
  }

  return (
    <section className="experience" id="journey" aria-labelledby="journey-title">
      <div className="wrap">
        <header className="section-heading">
          <div>
            <p className="eyebrow">Experience &amp; education</p>
            <h2 id="journey-title">From the pier to the codebase.</h2>
          </div>
          <p>My route into engineering, told in six short illustrations.</p>
        </header>
        <div className="journey-spread">
          <figure className="scene-figure">
            <canvas
              width="160"
              height="100"
              ref={canvas}
              role="img"
              aria-label={`${scene.title}, ${scene.org}. ${scene.story}`}
            />
            <figcaption>
              <div className="scene-caption" aria-live={playing ? 'off' : 'polite'}>
                <p className="date">
                  {scene.period} <span>/</span> {scene.org}
                </p>
                <h3>{scene.title}</h3>
                <p>{scene.story}</p>
              </div>
              <div className="transport" role="group" aria-label="Animation controls">
                <button
                  type="button"
                  aria-label="Previous scene"
                  onClick={() => setSelected(adjacent(selected, -1))}
                >
                  ←
                </button>
                <button type="button" onClick={() => setPlaying((value) => !value)}>
                  {playing ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  aria-label="Next scene"
                  onClick={() => setSelected(adjacent(selected, 1))}
                >
                  →
                </button>
              </div>
            </figcaption>
          </figure>
          <div className="timeline" role="group" aria-label="Explore my work and education history">
            <div className="timeline-label">
              <span>Employment</span>
              <span>Alongside work</span>
            </div>
            <div className="timeline-map">
              {employment.map(entry)}
              <div className="education-track">{education.map(entry)}</div>
            </div>
            <p className="timeline-footnote">
              I studied in Coventry on weekdays and took the train back to London for weekend shifts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
