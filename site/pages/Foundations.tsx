import { useState } from 'react';
import base from '../../tokens/semantic/base.json';
import theme from '../../tokens/semantic/theme.light.json';
import dimension from '../../tokens/primitive/dimension.json';
import color from '../../tokens/primitive/color.json';
import { Button } from '../../src';

const keys = (o: object) => Object.keys(o).filter((k) => !k.startsWith('$'));
const Swatch = ({ name, value }: { name: string; value: string }) => (
  <div className="swatch">
    <div className="chip" style={{ background: `var(${value})` }} />
    <code>{name}</code>
  </div>
);

function Colour() {
  return (
    <>
      <h2>Semantic colours (live)</h2>
      {Object.entries(theme.color).filter(([p]) => !p.startsWith('$')).map(([property, roles]) => (
        <section key={property}>
          <h3>{property}</h3>
          <div className="swatches">
            {Object.entries(roles as Record<string, object>).flatMap(([role, mods]) =>
              keys(mods).map((m) => <Swatch key={role + m} name={`${role}.${m}`} value={`--ds-color-${property}-${role}-${m}`} />),
            )}
          </div>
        </section>
      ))}
      <h2>Primitive ramps</h2>
      {['neutral', 'blue', 'red', 'green', 'amber'].map((hue) => (
        <div className="ramp" key={hue}>
          {keys(color.color[hue as 'blue']).map((step) => (
            <div key={step} title={`${hue}.${step}`} style={{ background: `var(--ds-ref-color-${hue}-${step})` }} />
          ))}
        </div>
      ))}
    </>
  );
}

function Typography() {
  return (
    <>
      <h2>Type styles</h2>
      {keys(base.typography).map((name) => (
        <div className="specimen" key={name}>
          <code>{name}</code>
          <span
            style={{
              fontFamily: `var(--ds-typography-${name}-font-family)`,
              fontSize: `var(--ds-typography-${name}-font-size)`,
              lineHeight: `var(--ds-typography-${name}-line-height)`,
              fontWeight: `var(--ds-typography-${name}-font-weight)`,
              letterSpacing: `var(--ds-typography-${name}-letter-spacing)`,
            }}
          >
            Interfaces that feel right
          </span>
        </div>
      ))}
    </>
  );
}

function Spacing() {
  return (
    <>
      <h2>Space scale</h2>
      {keys(dimension.space).map((k) => (
        <div className="specimen" key={k}>
          <code>space.{k}</code>
          <div className="bar" style={{ width: `var(--ds-ref-space-${k})` }} />
        </div>
      ))}
      <h2>Control heights</h2>
      <div className="row">
        <Button size="sm">Small</Button>
        <Button>Medium</Button>
        <Button size="lg">Large</Button>
      </div>
    </>
  );
}

function Radius() {
  return (
    <>
      <h2>Radius</h2>
      <div className="row">
        {keys(base.radius).map((k) => (
          <div key={k} className="tile" style={{ borderRadius: `var(--ds-radius-${k})` }}>{k}</div>
        ))}
      </div>
      <h2>Elevation</h2>
      <div className="row">
        {['raised', 'overlay', 'modal'].map((k) => (
          <div key={k} className="tile" style={{ boxShadow: `var(--ds-shadow-${k})` }}>{k}</div>
        ))}
      </div>
    </>
  );
}

function Motion() {
  const [moved, setMoved] = useState(false);
  return (
    <>
      <h2>Easing</h2>
      <Button variant="secondary" onClick={() => setMoved(!moved)}>Play</Button>
      {keys(base.motion.easing).map((k) => (
        <div className="specimen" key={k}>
          <code>{k}</code>
          <div className="track">
            <div className="dot" style={{ left: moved ? 'calc(100% - 1rem)' : 0, transitionTimingFunction: `var(--ds-motion-easing-${k})` }} />
          </div>
        </div>
      ))}
    </>
  );
}

function Layout() {
  return (
    <>
      <h2>Breakpoints</h2>
      <ul>
        {Object.entries(dimension.breakpoint).filter(([k]) => !k.startsWith('$')).map(([k, t]) => (
          <li key={k}><code>{k}</code> {(t as { $value: string }).$value}</li>
        ))}
      </ul>
    </>
  );
}

export const foundationViews: Record<string, () => React.JSX.Element> = {
  color: Colour,
  typography: Typography,
  'spacing-and-sizing': Spacing,
  'radius-border-elevation': Radius,
  motion: Motion,
  'layout': Layout,
};
