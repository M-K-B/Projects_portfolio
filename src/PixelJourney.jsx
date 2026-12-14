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
    period: '2026–Present',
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
const graduationCap = 'M2 9l10-5 10 5-10 5z M6 11v6q6 4 12 0v-6 M22 9v7';
const sceneIcons = {
  river: 'M6 18l-3-5 9-3 9 3-3 5 M6 12V6h12v6 M12 6V3 M12 10v6 M2 20q2 2 5 0t5 0 5 0 5 0',
  desk: 'M5 8h14l2 13H3z M9 10V6a3 3 0 0 1 6 0v4',
  collect: 'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5V13',
  code: 'M4 17V5h16v12 M4 17h16l2 3H2z M10 8l-3 3 3 3 M14 8l3 3-3 3',
  study: graduationCap,
  grad: graduationCap,
};
const sequence = ['river', 'study', 'desk', 'grad', 'collect', 'code'];
const adjacent = (id, step) => sequence[(sequence.indexOf(id) + step + sequence.length) % sequence.length];

export default function PixelJourney() {
  const [selected, setSelected] = useState('river');
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(!reduced);
  const [tour, setTour] = useState(true);
  const [visible, setVisible] = useState(false);
  const canvas = useRef(null);
  const progress = useRef(null);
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
    if (state.scene !== selected) {
      Object.assign(state, { scene: selected, time: 0 });
      if (!reduced) canvas.current.animate([{opacity: .25}, {opacity: 1}], {duration: 300});
    }
    const still = { collect: 11, grad: graduationStill }[selected] ?? 2;
    const paint = () => {
      renderer.current?.(selected, reduced && !playing && !state.time ? still : state.time);
      progress.current.style.transform = `scaleX(${state.time / sceneDuration(selected)})`;
    };
    paint();
    if (!playing || !visible) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      if (!document.hidden) state.time += Math.min((now - last) / 1000, 0.15);
      last = now;
      if (state.time >= sceneDuration(selected)) {
        if (tour) return setSelected(adjacent(selected, 1));
        state.time = 0;
      }
      paint();
    }, 1000 / 12);
    return () => clearInterval(timer);
  }, [selected, playing, reduced, visible, tour]);

  function selectScene(id) {
    setTour(false);
    setSelected(id);
  }

  function restart() {
    clock.current.time = 0;
    setSelected(sequence[0]);
    setTour(true);
    setPlaying(true);
  }

  function entry(key) {
    const item = scenes[key];
    return (
      <button
        type="button"
        key={key}
        className="timeline-entry"
        aria-pressed={selected === key}
        onClick={() => selectScene(key)}
      >
        <span className="date">{key === 'code' ? '2026 · IKEA' : item.period}{key !== 'code' && employment.includes(key) && ` · ${item.org}`}</span>
        {key === 'code' && <span className="current-role">Current role</span>}
        <strong>{item.title}</strong>
        {key === 'study' && <span className="school">{item.org}</span>}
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
          <p>From helping passengers board on the Thames to building software at IKEA. Select a stop to explore my journey.</p>
        </header>
        <div className="journey-spread">
          <div className="print-only">
            <h2>Experience &amp; education</h2>
            {[...employment].reverse().concat('grad').map(id => (
              <p key={id}><strong>{scenes[id].org} · {id === 'grad' ? 'BSc Computing' : scenes[id].title} · {id === 'grad' ? scenes.study.period : scenes[id].period}</strong><br />{scenes[id].story}</p>
            ))}
            <h2>Selected projects</h2>
            <p><strong>NetCase · C#, React, PostgreSQL</strong><br />Case management, postcode routing and live driver tracking with SignalR and Mapbox. <a href="https://netcase.michaelbradshaw.dev/">netcase.michaelbradshaw.dev</a></p>
            <p><strong>Lift Log, Cal Note &amp; Hutano · TypeScript, React Native, Convex</strong><br />Three connected mobile apps for training, nutrition and outdoor activity with a shared account.</p>
            <p><strong>RightBudget · SwiftUI</strong><br />A native iOS app for planning bills, comparing debt strategies and calculating available spending.</p>
          </div>
          <figure className="scene-figure">
            <div className="scene-heading">
              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor"
                strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={sceneIcons[selected]} />
              </svg>
              <span>{scene.org}</span>
              <span className="micro">{scene.period}</span>
            </div>
            <canvas
              width="160"
              height="100"
              ref={canvas}
              role="img"
              aria-label={`${scene.title}, ${scene.org}. ${scene.story}`}
            />
            <div className="scene-progress" aria-hidden="true"><div ref={progress} /></div>
            <figcaption>
              <div className="transport" role="group" aria-label="Animation controls">
                <span className="micro">0{sequence.indexOf(selected)+1} / 06</span>
                <button type="button" aria-label="Restart journey" title="Restart journey" onClick={restart}>↺</button>
                <button
                  type="button"
                  aria-label="Previous scene"
                  onClick={() => selectScene(adjacent(selected, -1))}
                >
                  ←
                </button>
                <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying((value) => !value)}>
                  {playing ? 'Ⅱ' : '▶'}
                </button>
                <button
                  type="button"
                  aria-label="Next scene"
                  onClick={() => selectScene(adjacent(selected, 1))}
                >
                  →
                </button>
              </div>
              <div className="captions" aria-live={playing && tour ? 'off' : 'polite'}>
                {sequence.map(id => (
                  <div key={id} className="scene-caption" aria-hidden={selected !== id}>
                    <h3>{scenes[id].title}</h3>
                    <p>{scenes[id].story}</p>
                  </div>
                ))}
              </div>
            </figcaption>
          </figure>
          <div className="timeline" data-education={education.includes(selected)} role="group" aria-label="Explore my work and education history"
            style={{ '--completed': sequence.slice(0, sequence.indexOf(selected)).filter(id => employment.includes(id)).length / 3 }}>
            <div className="timeline-label">
              <span>Employment</span>
              <span>Education</span>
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
