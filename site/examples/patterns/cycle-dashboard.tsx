import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Alert, Avatar, Badge, Button, EmptyState, SegmentedControl, Skeleton, Table, useToast } from '../../../src';
import './cycle-dashboard.css';

const days = ['Dec 21', 'Dec 22', 'Dec 23', 'Dec 24', 'Dec 25', 'Dec 26', 'Dec 27', 'Dec 28', 'Dec 29', 'Dec 30', 'Dec 31', 'Jan 1', 'Jan 2', 'Jan 3'];
const scope = [34, 34, 34, 37, 37, 37, 37, 37, 40, 40, 40, 40, 40];
const done = [0, 2, 5, 7, 7, 9, 10, 14, 17, 20, 22, 23, 26];

/* Points per group: done, in progress, not started. */
const breakdown = {
  assignee: [['Priya Raman', 9, 2, 1], ['Marcus Chen', 7, 3, 1], ['Tomás Ortega', 6, 2, 1], ['Aisha Bello', 4, 2, 2]],
  label: [['Feature', 9, 5, 3], ['Bug', 12, 2, 1], ['Design', 3, 1, 1], ['Chore', 2, 1, 0]],
} as const;
const parts = [['done', 'Done'], ['doing', 'In progress'], ['todo', 'Not started']] as const;

/* Bar length is the load, the fill inside it is how far along it is. */
function Workload({ by }: { by: keyof typeof breakdown }) {
  const rows = breakdown[by];
  const most = Math.max(...rows.map(([, ...v]) => v[0] + v[1] + v[2]));
  return (
    <div className="cd-load">
      <ul>
        {rows.map(([name, ...values]) => {
          const total = values[0] + values[1] + values[2];
          return (
            <li key={name} data-by={by}>
              {by === 'assignee' && <Avatar name={name} size="sm" tinted />}
              <span className="cd-load-name">{name}</span>
              <span className="cd-load-count"><strong>{values[0]}</strong> of {total} done</span>
              <span className="cd-load-bar" role="img" aria-label={parts.map(([, label], i) => `${values[i]} ${label.toLowerCase()}`).join(', ')} style={{ inlineSize: `${(total / most) * 100}%` }}>
                {parts.map(([key, label], i) => values[i]! > 0 && <i key={key} data-part={key} style={{ flexGrow: values[i] }} title={`${label}: ${values[i]} points`} />)}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="cd-load-legend" aria-hidden="true">{parts.map(([key, label]) => <span key={key} data-part={key}>{label}</span>)}</p>
    </div>
  );
}

const risky = [
  { id: 'MOB-412', title: 'Card payment fails when the billing address has an emoji', who: 'Marcus Chen', reason: 'Blocked' },
  { id: 'MOB-398', title: 'Show the total price with fees on search results', who: 'Priya Raman', reason: 'No update in 4 days' },
  { id: 'MOB-421', title: 'Offline boarding pass does not refresh after a gate change', who: 'Tomás Ortega', reason: 'Not started' },
];

/* Scope and completed work on one axis. Pointer or arrow keys read a day. */
function Burnup() {
  // Drawn at the real width, so labels stay the same size on every screen.
  const box = useRef<HTMLDivElement>(null);
  const [W, setW] = useState(640);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => entry!.contentRect.width && setW(entry!.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  const H = 220, left = 28, right = 72, top = 12, bottom = 24;
  const max = 45;
  const [at, setAt] = useState<number | null>(null);
  const x = (i: number) => left + (i / (days.length - 1)) * (W - left - right);
  const y = (v: number) => top + (1 - v / max) * (H - top - bottom);
  const line = (values: number[]) => values.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('');
  const last = done.length - 1;
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round((((e.clientX - box.left) / box.width) * W - left) / ((W - left - right) / (days.length - 1)));
    setAt(Math.max(0, Math.min(last, i)));
  };
  return (
    <div className="cd-chart" ref={box}>
      <svg
        viewBox={`0 0 ${W} ${H}`} role="img" tabIndex={0}
        aria-label={`Burn-up chart. ${done[last]} of ${scope[last]} points completed by ${days[last]}. Use left and right arrows to read each day.`}
        onPointerMove={move} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); setAt((a) => Math.max(0, Math.min(last, (a ?? last) + (e.key === 'ArrowLeft' ? -1 : 1)))); } }}
      >
        {[0, 15, 30, 45].map((v) => <g key={v}><line className="cd-grid" x1={left} x2={W - right} y1={y(v)} y2={y(v)} /><text x={left - 6} y={y(v) + 4} textAnchor="end">{v}</text></g>)}
        {(W < 420 ? [0, 8, 13] : [0, 4, 8, 13]).map((i) => <text key={i} x={x(i)} y={H - 6} textAnchor="middle">{days[i]}</text>)}
        <line className="cd-ideal" x1={x(0)} y1={y(0)} x2={x(days.length - 1)} y2={y(scope[last]!)} />
        <path className="cd-scope" d={line(scope)} />
        <path className="cd-done" d={line(done)} />
        <text x={x(last)} y={y(scope[last]!) - 8} textAnchor="end">Scope {scope[last]}</text>
        <text x={x(last) + 8} y={y(done[last]!) + 4}>Done {done[last]}</text>
        {at !== null && <g><line className="cd-cross" x1={x(at)} x2={x(at)} y1={top} y2={H - bottom} /><circle className="cd-dot-scope" cx={x(at)} cy={y(scope[at]!)} r="4" /><circle className="cd-dot-done" cx={x(at)} cy={y(done[at]!)} r="4" /></g>}
      </svg>
      <p className="cd-readout" aria-live="polite">{at === null ? ' ' : `${days[at]}: ${done[at]} done of ${scope[at]} points`}</p>
      <ul className="cd-legend">
        <li><span data-key="done" />Completed</li><li><span data-key="scope" />Scope</li><li><span data-key="ideal" />Ideal pace</li>
      </ul>
    </div>
  );
}

export default function CycleDashboard({ status = 'ready' }: { status?: 'loading' | 'error' | 'ready' }) {
  const { toast } = useToast();
  const [state, setState] = useState(status);
  const [by, setBy] = useState<keyof typeof breakdown>('assignee');
  const [asTable, setAsTable] = useState('chart');
  const [items, setItems] = useState(risky);
  const reload = () => { setState('loading'); setTimeout(() => setState('ready'), 900); };
  const moveOut = (id: string) => {
    const before = items;
    setItems(items.filter((i) => i.id !== id));
    toast({ title: `${id} moved to Cycle 25`, action: { label: 'Undo', onClick: () => setItems(before) } });
  };

  return (
    <div className="cd">
      <header className="cd-head">
        <div><h1>Cycle 24</h1><p className="cd-muted">Mobile team · Dec 21 to Jan 3 · 1 day left</p></div>
        <Button variant="secondary" size="sm" onClick={reload} loading={state === 'loading'}>Refresh</Button>
      </header>
      <main className="cd-page">

        {state === 'error' && (
          <Alert variant="destructive" title="Could not load this cycle" action={<Button size="sm" variant="secondary" onClick={reload}>Try again</Button>}>
            Your data is safe. This is usually a connection problem.
          </Alert>
        )}
        {state === 'loading' && (
          <div aria-busy="true" aria-label="Loading cycle" className="cd-loading">
            <div className="cd-stats">{[0, 1, 2, 3].map((n) => <Skeleton key={n} shape="block" height="5.5rem" />)}</div>
            <Skeleton shape="block" height="18rem" />
            <Skeleton lines={4} />
          </div>
        )}
        {state === 'ready' && (
          <>
            <dl className="cd-stats">
              <div><dt>Scope</dt><dd>40</dd><dd className="cd-muted">+6 added after start</dd></div>
              <div><dt>Completed</dt><dd>26</dd><dd className="cd-muted">65% of scope</dd></div>
              <div><dt>In progress</dt><dd>9</dd><dd className="cd-muted">across 4 people</dd></div>
              <div><dt>Projected</dt><dd>29</dd><dd><Badge variant="warning" size="sm">11 points at risk</Badge></dd></div>
            </dl>

            <section className="cd-card" aria-labelledby="cd-progress">
              <div className="cd-card-head">
                <h2 id="cd-progress">Progress in points</h2>
                <SegmentedControl size="sm" aria-label="Show progress as" value={asTable} onValueChange={setAsTable} options={[{ value: 'chart', label: 'Chart' }, { value: 'table', label: 'Table' }]} />
              </div>
              {asTable === 'chart' ? <Burnup /> : (
                <div className="cd-scroll" tabIndex={0}>
                  <Table caption="Points by day" columns={[{ key: 'day', header: 'Day' }, { key: 'done', header: 'Completed', align: 'end' }, { key: 'scope', header: 'Scope', align: 'end' }]} rows={done.map((d, i) => ({ day: days[i]!, done: d, scope: scope[i]! }))} rowKey={(r) => r.day} />
                </div>
              )}
            </section>

            <div className="cd-columns">
              <section className="cd-card" aria-labelledby="cd-by">
                <div className="cd-card-head">
                  <h2 id="cd-by">Workload</h2>
                  <SegmentedControl size="sm" aria-label="Break down by" value={by} onValueChange={(v) => setBy(v as keyof typeof breakdown)} options={[{ value: 'assignee', label: 'Assigned' }, { value: 'label', label: 'Label' }]} />
                </div>
                <Workload by={by} />
              </section>
              <section className="cd-card" aria-labelledby="cd-risk">
                <div className="cd-card-head"><h2 id="cd-risk">Needs attention</h2><span className="cd-muted">{items.length}</span></div>
                {items.length === 0 ? <EmptyState size="sm" title="Nothing at risk" description="Blocked and stalled issues show up here." /> : (
                  <ul className="cd-list">
                    {items.map((i) => (
                      <li key={i.id} className="cd-risk">
                        <div><a className="ds-focusable" href={`#${i.id}`}>{i.title}</a><span className="cd-muted">{i.id} · {i.who}</span></div>
                        <span><Badge variant={i.reason === 'Blocked' ? 'destructive' : 'warning'} size="sm">{i.reason}</Badge></span>
                        <Button variant="ghost" size="sm" aria-label={`Move to next cycle: ${i.id}`} onClick={() => moveOut(i.id)}>Move to next</Button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
