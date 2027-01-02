import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './chart.css';

export type ChartSeries = { key: string; label: string };
export type ChartDatum = { label: string; values: Record<string, number> };

export type ChartProps = {
  /** Names the chart and is shown above it. */
  title: string;
  /** One entry per point along the x axis, already aggregated. */
  data: ChartDatum[];
  /** Up to five. Their order fixes their colours. */
  series: ChartSeries[];
  /** `bars` stacks parts of a total, `lines` compares trends. */
  type?: 'bars' | 'lines';
  /** Totals per series under the plot. */
  legend?: boolean;
  /** Formats values in the axis, tooltip and legend. */
  format?: (value: number) => string;
  /** Plot height in pixels. */
  height?: number;
  loading?: boolean;
  /** Shown when there is no data. */
  empty?: ReactNode;
  className?: string;
};

const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
const niceStep = (max: number) => {
  const raw = max / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 2.5, 5, 10].find((m) => m * power >= raw)! * power;
};
const AXIS = 40;
const BOTTOM = 24;
const TOP = 8;

export function Chart({ title, data, series, type = 'bars', legend = true, format = (v) => compact.format(v), height = 220, loading, empty = 'No data yet.', className }: ChartProps) {
  const shown = series.slice(0, 5);
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const frame = useRef<HTMLDivElement>(null);
  const none = !loading && (data.length === 0 || shown.length === 0);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const watch = new ResizeObserver(([entry]) => setWidth(entry!.contentRect.width));
    watch.observe(el);
    return () => watch.disconnect();
  }, [loading, none]);

  const value = (d: ChartDatum, key: string) => Math.max(0, d.values[key] ?? 0);
  const totals = shown.map((s) => data.reduce((sum, d) => sum + value(d, s.key), 0));
  const peak = Math.max(0, ...data.map((d) => (type === 'bars' ? shown.reduce((sum, s) => sum + value(d, s.key), 0) : Math.max(...shown.map((s) => value(d, s.key))))));
  const step = niceStep(peak || 4);
  const top = Math.ceil((peak || 4) / step) * step;
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => i * step);
  const plot = Math.max(0, width - AXIS);
  const slot = data.length ? plot / data.length : 0;
  const x = (i: number) => AXIS + slot * i + slot / 2;
  const y = (v: number) => TOP + (height - TOP - BOTTOM) * (1 - v / top);
  const every = Math.max(1, Math.ceil(56 / (slot || 56)));
  const bar = Math.max(2, Math.min(32, slot * 0.6));
  const index = active === null ? null : Math.min(active, data.length - 1);

  const key = (e: KeyboardEvent) => {
    const next = e.key === 'ArrowRight' ? (index ?? -1) + 1 : e.key === 'ArrowLeft' ? (index ?? data.length) - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? data.length - 1 : null;
    if (e.key === 'Escape') setActive(null);
    if (next === null) return;
    e.preventDefault();
    setActive(Math.min(data.length - 1, Math.max(0, next)));
  };
  const point = (clientX: number, box: DOMRect) => {
    const i = Math.floor((clientX - box.left - AXIS) / slot);
    setActive(i >= 0 && i < data.length ? i : null);
  };
  const reading = (i: number) => `${data[i]!.label}: ${shown.map((s) => `${s.label} ${format(value(data[i]!, s.key))}`).join(', ')}`;

  return (
    <figure className={cx('ds-chart ds-text-body', className)} data-type={type}>
      <figcaption className="ds-chart-title ds-text-label">{title}</figcaption>
      {loading ? (
        <div className="ds-chart-loading" style={{ height }} role="status" aria-label={`Loading ${title}`}>
          {[45, 70, 55, 85, 65, 40, 75].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
        </div>
      ) : none ? (
        <div className="ds-chart-empty" style={{ height }}>{empty}</div>
      ) : (
        <div className="ds-chart-plot ds-focusable" ref={frame} tabIndex={0} role="group" aria-label={`${title}. Use the arrow keys to read each point.`}
          onKeyDown={key} onBlur={() => setActive(null)}
          onPointerMove={(e) => point(e.clientX, e.currentTarget.getBoundingClientRect())}
          onPointerDown={(e) => point(e.clientX, e.currentTarget.getBoundingClientRect())}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive(null); }}>
          <svg width="100%" height={height} aria-hidden="true">
            {width > 0 && (
              <>
                {ticks.map((t) => (
                  <g key={t}>
                    <line className="ds-chart-gridline" x1={AXIS} x2={width} y1={y(t)} y2={y(t)} />
                    <text className="ds-chart-tick" x={AXIS - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">{format(t)}</text>
                  </g>
                ))}
                {data.map((d, i) => (i % every === 0 ? <text key={i} className="ds-chart-tick" x={x(i)} y={height - 6} textAnchor="middle">{d.label}</text> : null))}
                {index !== null && <rect className="ds-chart-band" x={AXIS + slot * index} y={TOP} width={slot} height={height - TOP - BOTTOM} />}
                {type === 'bars' && data.map((d, i) => {
                  let base = 0;
                  const parts = shown.map((s, n) => ({ n, v: value(d, s.key) })).filter((p) => p.v > 0);
                  return parts.map((p, at) => {
                    const from = y(base);
                    const to = y((base += p.v));
                    const h = Math.max(1, from - to - (at === 0 ? 0 : 2));
                    const r = at === parts.length - 1 ? Math.min(4, bar / 2, h) : 0;
                    const left = x(i) - bar / 2;
                    return <path key={`${i}-${p.n}`} className="ds-chart-bar" data-series={p.n + 1} d={`M${left} ${to + h}V${to + r}q0 ${-r} ${r} ${-r}h${bar - 2 * r}q${r} 0 ${r} ${r}V${to + h}z`} />;
                  });
                })}
                {type === 'lines' && shown.map((s, n) => (
                  <g key={s.key} data-series={n + 1}>
                    <polyline className="ds-chart-line" data-series={n + 1} points={data.map((d, i) => `${x(i)},${y(value(d, s.key))}`).join(' ')} />
                    {(index !== null || data.length === 1) && <circle className="ds-chart-dot" data-series={n + 1} cx={x(index ?? 0)} cy={y(value(data[index ?? 0]!, s.key))} r={4} />}
                  </g>
                ))}
              </>
            )}
          </svg>
          {index !== null && width > 0 && (
            <div className="ds-chart-tooltip ds-text-caption" aria-hidden="true" data-side={x(index) > width / 2 ? 'start' : 'end'} style={{ left: x(index) }}>
              <span className="ds-chart-tooltip-title">{data[index]!.label}</span>
              {shown.map((s, n) => <span key={s.key} className="ds-chart-row"><span className="ds-chart-key" data-series={n + 1} /><span>{s.label}</span><b>{format(value(data[index]!, s.key))}</b></span>)}
            </div>
          )}
          <span className="ds-chart-hidden" aria-live="polite">{index !== null ? reading(index) : ''}</span>
        </div>
      )}
      {legend && !loading && !none && (
        <ul className="ds-chart-legend ds-text-caption">
          {shown.map((s, n) => <li key={s.key}><span className="ds-chart-key" data-series={n + 1} /><span>{s.label}</span><b>{format(totals[n]!)}</b></li>)}
        </ul>
      )}
      {!loading && !none && (
        <table className="ds-chart-hidden">
          <caption>{title}</caption>
          <thead><tr><th scope="col">Point</th>{shown.map((s) => <th key={s.key} scope="col">{s.label}</th>)}</tr></thead>
          <tbody>{data.map((d, i) => <tr key={i}><th scope="row">{d.label}</th>{shown.map((s) => <td key={s.key}>{format(value(d, s.key))}</td>)}</tr>)}</tbody>
        </table>
      )}
    </figure>
  );
}
