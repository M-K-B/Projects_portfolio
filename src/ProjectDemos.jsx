import { useEffect, useRef, useState } from 'react';

const plates = [
  [25, '#e67560'], [20, '#76a5d9'], [15, '#edc36d'], [10, '#79b79a'],
  [5, '#efeae0'], [2.5, '#aaa69f'], [1.25, '#c8aa89'],
];

function loadPlates(remaining) {
  const side = [];
  for (const [kg] of plates) {
    while (remaining >= kg) {
      side.push(kg);
      remaining -= kg;
    }
  }
  return side;
}

export function Barbell() {
  const [bar, setBar] = useState(20);
  const [unit, setUnit] = useState('kg');
  const [side, setSide] = useState(() => loadPlates(42.5));
  const load = side.reduce((sum, kg) => sum + kg, 0);
  const weight = bar + load * 2;
  const display = kg => unit === 'kg' ? kg : Number((kg * 2.20462262).toFixed(2));
  function reset() {
    setBar(20);
    setUnit('kg');
    setSide(loadPlates(42.5));
  }
  return (
    <div className="demo barbell">
      <p className="micro">Interactive demo · Plate calculator</p>
      <label>Bar weight <select value={bar} onChange={e => setBar(Number(e.target.value))}>
        {[10, 15, 20].map(kg => <option key={kg} value={kg}>{display(kg)} {unit}</option>)}
      </select></label>
      <label>Units <select value={unit} onChange={e => setUnit(e.target.value)}>
        <option>kg</option><option>lb</option>
      </select></label>
      <div className="weight">
        <button aria-label="Decrease weight" disabled={!load} onClick={() => setSide(loadPlates(load - 1.25))}>−</button>
        <strong>{display(weight)} {unit}</strong>
        <button aria-label="Increase weight" disabled={load >= 100} onClick={() => setSide(loadPlates(load + 1.25))}>+</button>
      </div>
      <div className="bar">
        {['left', 'right'].map(position => (
          <div key={position}>
            {side.map((kg, i) => (
              <button key={`${kg}-${i}`} aria-label={`Remove ${display(kg)} ${unit} from both sides, ${position} plate ${i+1}`}
                onClick={() => setSide(side.filter((_, index) => index !== i))}
                style={{background: plates.find(([size]) => size === kg)[1], height: `${24 + kg * 2}px`}} />
            ))}
          </div>
        ))}
      </div>
      <output>{display(weight)} {unit} total · {side.length ? `${display(load)} ${unit} per side` : 'Empty bar'}</output>
      <div className="plate-options" role="group" aria-label={`Add a plate to each side in ${unit}`}>
        {plates.map(([kg, colour]) => <button key={kg} style={{'--plate': colour}}
          disabled={load + kg > 100 || side.length >= 8}
          onClick={() => setSide([...side, kg].sort((a,b) => b-a))}>+{display(kg)}</button>)}
        <button onClick={() => setSide([])}>Clear</button>
      </div>
      <small>Tap a plate to remove the pair. ± recalculates the load.{unit === 'lb' && ' Metric plates shown in pounds.'}</small>
      <button className="demo-reset" onClick={reset}>Reset to 105 kg</button>
    </div>
  );
}

const pounds = new Intl.NumberFormat('en-GB', {style: 'currency', currency: 'GBP', maximumFractionDigits: 0});

function useBalanceLabel(amount) {
  const value = useRef(amount);
  const label = useRef(null);
  useEffect(() => {
    const from = value.current;
    const start = performance.now();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    function render(now) {
      const fraction = reduced || from === amount ? 1 : Math.min(1, (now - start) / 200);
      value.current = amount + (from - amount) * (1 - fraction) ** 3;
      label.current.textContent = pounds.format(value.current);
      if (fraction < 1) frame = requestAnimationFrame(render);
    }
    render(start);
    return () => cancelAnimationFrame(frame);
  }, [amount]);
  return label;
}

const exampleBudget = { Income: 2500, Bills: 1200, Savings: 300 };

export function Budget() {
  const [values, setValues] = useState(exampleBudget);
  const balance = values.Income - values.Bills - values.Savings;
  const percent = values.Income > 0 ? Math.round(100 * Math.max(0, balance) / values.Income) : 0;
  const labelRef = useBalanceLabel(Math.abs(balance));
  return (
    <div className="demo budget">
      <p className="micro">Interactive demo · Monthly budget</p>
      <div className="spending-bar" aria-hidden="true">
        <span style={{flexGrow: Number(values.Bills)}} />
        <span style={{flexGrow: Number(values.Savings)}} />
        <span style={{flexGrow: Math.max(0, balance)}} />
      </div>
      {Object.entries(values).map(([label, amount]) => (
        <div key={label}>
          <label>{label}<span>£ <input type="number" min="0" max="99999" value={amount}
            onChange={e => setValues({...values, [label]: e.target.value === '' ? '' : Math.max(0, Math.min(99999, Math.round(e.target.valueAsNumber)))})}
            onBlur={() => { if (amount === '') setValues({...values, [label]: 0}); }} /></span></label>
          <input type="range" aria-label={`${label} slider`} aria-valuetext={pounds.format(amount)} min="0" max={Math.max(amount, label === 'Income' ? 6000 : 3000)} step="1"
            value={amount || 0} onChange={e => setValues({...values, [label]: e.target.valueAsNumber})} />
        </div>
      ))}
      <output>
        <span>{balance < 0 ? 'Shortfall' : 'Safe to spend'}<br />{percent}% left</span>
        <span className="visually-hidden">{pounds.format(Math.abs(balance))}</span>
        <strong ref={labelRef} aria-hidden="true" />
      </output>
      <button className="demo-reset" onClick={() => setValues(exampleBudget)}>Reset example budget</button>
    </div>
  );
}

const rates = { GBP: 1, EUR: 1.17, USD: 1.29, JPY: 192 };

export function Currency() {
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState('GBP');
  const [to, setTo] = useState('EUR');
  const options = Object.keys(rates).map(code => <option key={code}>{code}</option>);
  const result = Number((amount * rates[to] / rates[from]).toFixed(2));
  return (
    <div className="demo currency">
      <p className="micro">Interactive demo · Sample rates</p>
      <select aria-label="From currency" value={from} onChange={e => setFrom(e.target.value)}>{options}</select> → <select aria-label="To currency" value={to} onChange={e => setTo(e.target.value)}>{options}</select>
      <label>Amount: {amount} {from}
        <input type="range" min="0" max="1000" step="5" value={amount}
          onChange={e => setAmount(e.target.valueAsNumber)} />
      </label>
      <code>GET /convert?from={from}&amp;to={to}&amp;amount={amount}</code>
      <output>{JSON.stringify({ currency: to, result }, null, 2)}</output>
    </div>
  );
}

const route = 'M30 124H99V80H175V39H259V83H326';

export function Dispatch() {
  const [progress, setProgress] = useState(0);
  const [running, setPlaying] = useState(false);
  const finished = progress === 100;
  const playing = running && !finished;
  const status = finished ? 'Delivered' : progress >= 20 ? 'In transit' : progress > 0 ? 'Collected' : 'Assigned';
  const path = useRef(null);
  const van = useRef(null);
  useEffect(() => {
    const {x,y} = path.current.getPointAtLength(path.current.getTotalLength() * progress / 100);
    van.current.setAttribute('transform', `translate(${x} ${y})`);
  }, [progress]);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setProgress(p => Math.min(100, p + 1)), 80);
    return () => clearInterval(timer);
  }, [playing]);
  return (
    <div className="dispatch">
      <div className="architecture">
        <p className="micro">How NetCase works</p>
        <div className="systems">
          {[
            ['react','React dashboard','Cases & dispatch'],
            [null,'Driver interface','GPS updates'],
            ['dotnet','ASP.NET Core','API + SignalR hubs'],
            ['postgresql','PostgreSQL','Case records'],
            ['mapbox','Mapbox','Driver tracking'],
          ].map(([icon, title, detail]) => (
            <div key={title}>
              <svg width="22" height="22" aria-hidden="true">{icon ? <use href={`${import.meta.env.BASE_URL}architecture.svg#${icon}`} /> :
                <path d="M11 21Q3 12 3 9a8 8 0 0 1 16 0q0 3-8 12ZM14 9a3 3 0 1 0-6 0 3 3 0 0 0 6 0" fill="none" stroke="currentColor" strokeWidth="2" />}</svg>
              <strong>{title}</strong><small>{detail}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="demo route">
        <p className="micro">Interactive demo · Simulated route</p>
        <div className="route-id"><span>NC-042 · Willow Rd</span><span>{finished ? 'Arrived' : `ETA ${Math.ceil((100 - progress) * .24)} min`}</span></div>
        <svg viewBox="0 0 356 160" role="img" aria-label="Fictional delivery route from the depot to Willow Road">
          <defs>
            <pattern id="blocks" width="38" height="41" patternUnits="userSpaceOnUse" x="23" y="39">
              <rect width="38" height="41" fill="#f7f7ed" />
              <rect x="4" y="4" width="30" height="33" rx="4" fill="#e2e6dc" />
            </pattern>
          </defs>
          <rect width="356" height="160" fill="url(#blocks)" />
          <path d="M-5 23Q105 32 158 101T365 119" fill="none" stroke="#a3d6e2" strokeWidth="15" />
          <path d={route} ref={path} fill="none" stroke="#205956" strokeWidth="5" strokeLinejoin="round" />
          <g fill="#173938" fontSize="11" fontWeight="600">
            <text x="15" y="148">Depot</text><text x="272" y="61">Willow Rd</text>
            <circle cx="30" cy="124" r="5" /><circle cx="326" cy="83" r="5" />
          </g>
          <g ref={van}><circle r="10" fill="#bf4b26" stroke="white" strokeWidth="3" /></g>
        </svg>
        <input type="range" aria-label="Delivery progress" value={progress} onChange={e => { setPlaying(false); setProgress(e.target.valueAsNumber); }} />
        <button onClick={() => { if (finished) setProgress(0); setPlaying(!playing); }}>
          {finished ? 'Replay' : playing ? 'Pause' : progress ? 'Resume' : 'Start delivery'}
        </button>
        <output>{status}</output>
      </div>
    </div>
  );
}

export function ConnectedApps() {
  return (
    <aside className="connected">
      <p className="micro">One account · Three apps</p>
      <div><a href="#lift-log">Lift Log</a><a href="#cal-note">Cal Note</a><a href="#hutano">Hutano</a></div>
      <strong>Shared Convex backend</strong>
      <p>Sign in once per app with the same account. A session logged in Lift Log also appears in Hutano’s activity journal.</p>
    </aside>
  );
}
