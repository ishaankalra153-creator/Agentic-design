/** Live specimens for the foundation pages. Each one fills a `<!-- demo: name -->` marker. */
import { useState, type ReactNode } from 'react';
import base from '../../tokens/semantic/base.json';
import theme from '../../tokens/semantic/theme.light.json';
import dimension from '../../tokens/primitive/dimension.json';
import color from '../../tokens/primitive/color.json';
import { Alert, Avatar, Badge, Button, Input, SegmentedControl, Select, Switch } from '../../src';
import { useCopy } from '../Code';

const keys = (o: object) => Object.keys(o).filter((k) => !k.startsWith('$'));
type Roles = Record<string, Record<string, unknown>>;
const roles = (property: string) => (theme.color as unknown as Record<string, Roles>)[property]!;
const names = (property: string, pick: string[]) =>
  pick.flatMap((role) => keys(roles(property)[role] ?? {}).map((m) => [role, m] as const));

/** A framed live demo with its controls underneath. */
function Stage({ children, controls }: { children: ReactNode; controls?: ReactNode }) {
  return (
    <div className="example">
      <div className="canvas">{children}</div>
      {controls && <div className="controls">{controls}</div>}
    </div>
  );
}
const Control = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="control"><span>{label}</span><div className="segments">{children}</div></div>
);
const Pick = ({ label, values, value, set }: { label: string; values: string[]; value: string; set: (v: string) => void }) => (
  <Control label={label}>
    <SegmentedControl size="sm" aria-label={label} value={value} onValueChange={set} options={values.map((v) => ({ value: v, label: v }))} />
  </Control>
);

const uses: Record<string, string> = {
  'bg.canvas.rest': 'The page', 'bg.surface.rest': 'Cards and fields', 'bg.overlay.rest': 'Menus, popovers, dialogs', 'bg.muted.rest': 'Recessed tracks and trays',
  'fg.neutral.rest': 'Titles and body text', 'fg.neutral.muted': 'Descriptions and metadata', 'fg.neutral.disabled': 'Unavailable controls',
  'border.neutral.rest': 'Dividers', 'border.neutral.strong': 'Control edges', 'border.focus.rest': 'The focus ring',
  'bg.solid.rest': 'Primary button', 'bg.primary.rest': 'Selected and checked', 'bg.destructive.rest': 'Destructive button', 'fg.primary.text': 'Links',
};

const modifierUse: Record<string, string> = {
  hover: 'Hover state', active: 'Pressed state', subtle: 'Tinted background', on: 'Text on the solid fill', text: 'Coloured text', rest: 'Default', strong: 'Stronger edge',
};

/** One row per token: swatch, name to copy, and what it is for. */
function Tokens({ property, pick }: { property: string; pick: string[] }) {
  const copy = useCopy();
  return (
    <ul className="token-rows">
      {names(property, pick).map(([role, m]) => {
        const variable = `--ds-color-${property}-${role}-${m}`;
        return (
          <li key={variable}>
            <span className="token-swatch" style={{ background: `var(${variable})` }} />
            <button type="button" className="token-name ds-focusable" onClick={() => copy(`var(${variable})`, 'Variable')}>{role}.{m}</button>
            <span className="token-use">{uses[`${property}.${role}.${m}`] ?? modifierUse[m] ?? ''}</span>
          </li>
        );
      })}
    </ul>
  );
}

/** A booking workspace: every colour on it is a semantic token, switchable by theme. */
function ColourPlay() {
  const [mode, setMode] = useState('light');
  const [show, setShow] = useState('product');
  const note = (token: string) => (show === 'tokens' ? <code className="token-note">{token}</code> : null);
  return (
    <Stage controls={<>
      <Pick label="Theme" values={['light', 'dark']} value={mode} set={setMode} />
      <Pick label="Show" values={['product', 'tokens']} value={show} set={setShow} />
    </>}>
      <div className="app" data-width="lg" data-theme={mode}>
        <div className="app-head">
          <div className="cluster"><span className="app-title">Team offsite · Lisbon</span><Badge variant="primary">6 travellers</Badge></div>
          <Button size="sm">Book all</Button>
        </div>
        <div className="shell">
          <div className="shell-nav">{note('bg.canvas')}<span data-current>Flights</span><span>Stays</span><span>Transfers</span><span>Expenses</span></div>
          <div>
            <ul className="items">
              {([['Priya Raman', 'BLR → LIS · 14 Mar, 02:10', 'success', 'Ticketed'], ['Marcus Chen', 'SFO → LIS · 14 Mar, 17:45', 'warning', 'Hold ends today'], ['Elena Voss', 'BER → LIS · 15 Mar, 09:30', 'destructive', 'Payment failed'], ['Aisha Bello', 'LOS → LIS · 14 Mar, 23:05', 'neutral', 'Not booked']] as const).map(([name, route, tone, status], i) => (
                <li className="item" key={name} data-current={i === 1 || undefined}>
                  <Avatar name={name} size="sm" />
                  <span className="item-main"><span className="item-title">{name}</span><span className="muted small num">{route}</span></span>
                  <Badge variant={tone} dot>{status}</Badge>
                </li>
              ))}
            </ul>
            {note('bg.surface · fg.neutral · bg.primary.subtle (selected row)')}
            <div className="app-body">
              <Alert variant="warning" title="Fare hold ends in 3 hours" action={<Button size="sm" variant="secondary">Review</Button>}>Marcus's fare rises by $214 after that.</Alert>
              {note('bg.warning.subtle · fg.warning.text')}
            </div>
          </div>
        </div>
        <div className="app-foot"><span className="muted">Estimated total <strong className="num">$4,870</strong></span>{note('fg.neutral.muted · border.neutral')}<Button size="sm" variant="ghost">Export</Button></div>
      </div>
    </Stage>
  );
}

const ramps = () => (
  <div className="ramps">
    {['neutral', 'pink', 'blue', 'red', 'green', 'amber'].map((hue) => (
      <div className="ramp-row" key={hue}>
        <code>{hue}</code>
        <div className="ramp">
          {keys(color.color[hue as 'blue']).map((step) => <div key={step} title={`${hue}.${step}`} style={{ background: `var(--ds-ref-color-${hue}-${step})` }} />)}
        </div>
      </div>
    ))}
  </div>
);

const type = (name: string) => ({
  fontFamily: `var(--ds-typography-${name}-font-family)`,
  fontSize: `var(--ds-typography-${name}-font-size)`,
  lineHeight: `var(--ds-typography-${name}-line-height)`,
  fontWeight: `var(--ds-typography-${name}-font-weight)`,
  letterSpacing: `var(--ds-typography-${name}-letter-spacing)`,
});
const ref = (v: string) => v.replace(/[{}]/g, '').split('.').pop()!;
const typeUse: Record<string, [string, string]> = {
  display: ['Ship with confidence', 'Marketing headlines'], 'heading-lg': ['Project settings', 'Page titles'], 'heading-md': ['Team members', 'Section titles'],
  title: ['Delete project?', 'Card and dialog titles'], 'body-lg': ['An introduction that sets up the page.', 'Introductions'],
  body: ['Changes are saved as you make them.', 'Default text'], label: ['Save changes', 'Controls and field names'],
  caption: ['Updated 3 minutes ago', 'Help text and metadata'], code: ['--ds-color-bg-canvas-rest', 'Code and tokens'],
};

function Styles({ list }: { list: string[] }) {
  const styles = base.typography as unknown as Record<string, { $value: Record<string, string> }>;
  return (
    <ul className="type-rows">
      {list.filter((n) => styles[n]).map((name) => (
        <li key={name}>
          <div><code>{name}</code><span>{typeUse[name]?.[1]}</span></div>
          <p style={type(name)}>{typeUse[name]?.[0] ?? name}</p>
          <small>{ref(styles[name]!.$value.fontSize!)} / {ref(styles[name]!.$value.fontWeight!)}</small>
        </li>
      ))}
    </ul>
  );
}

function TypePlay() {
  const [name, setName] = useState('heading-lg');
  return (
    <Stage controls={
      <Control label="Style">
        <div className="pick-select">
          <Select label="Style" value={name} onValueChange={(v) => v && setName(v)} options={keys(base.typography).map((v) => ({ value: v, label: v }))} />
        </div>
      </Control>
    }>
      <p className="type-sample" style={type(name)}>Interfaces that feel right come from many small decisions.</p>
    </Stage>
  );
}

function RadiusPlay() {
  const [role, setRole] = useState('surface');
  return (
    <Stage controls={<Pick label="Role" values={['indicator', 'control', 'surface', 'overlay', 'pill']} value={role} set={setRole} />}>
      <div className="radius-big" style={{ borderRadius: `var(--ds-radius-${role})` }}><code>radius.{role}</code></div>
    </Stage>
  );
}

const radiusUse: Record<string, string> = {
  indicator: 'Tags, tab washes, the segmented thumb', control: 'Buttons and fields', surface: 'Cards and popups', overlay: 'Dialogs and sheets',
  pill: 'Badges, avatars, sliders', track: 'Switch track', thumb: 'Switch thumb',
};

const radii = () => (
  <div className="tiles">
    {['indicator', 'control', 'surface', 'overlay', 'pill', 'track', 'thumb'].map((k) => (
      <figure key={k}>
        <div className="corner" style={{ borderTopLeftRadius: k === 'pill' ? '3rem' : `var(--ds-radius-${k})` }} />
        <figcaption><code>{k}</code><span>{radiusUse[k]}</span></figcaption>
      </figure>
    ))}
  </div>
);

const nesting = () => (
  <Stage>
    <div className="nest-outer"><div className="nest-inner">radius.control</div></div>
    <code>overlay 16 − gap 8 = control 8</code>
  </Stage>
);

const elevation = () => (
  <div className="tiles">
    {[['control', 'Buttons and fields'], ['raised', 'Lifted cards'], ['overlay', 'Menus and popovers'], ['modal', 'Dialogs']].map(([k, use]) => (
      <figure key={k}>
        <div className="level" style={{ boxShadow: `var(--ds-shadow-${k})` }} />
        <figcaption><code>{k}</code><span>{use}</span></figcaption>
      </figure>
    ))}
  </div>
);

function SpacePlay() {
  const [gap, setGap] = useState('md');
  return (
    <Stage controls={<Pick label="Gap" values={['xs', 'sm', 'md', 'lg']} value={gap} set={setGap} />}>
      <div className="space-demo" style={{ gap: `var(--ds-space-gap-${gap})` }}><i /><i /><i /></div>
      <code>space.gap.{gap}</code>
    </Stage>
  );
}

const spaceScale = () => (
  <ul className="token-rows">
    {Object.entries(dimension.space).filter(([k]) => !k.startsWith('$')).map(([k, t]) => (
      <li key={k}>
        <code className="token-name">space.{k}</code>
        <span className="token-use">{(t as { $value: string }).$value}</span>
        <span className="bar" style={{ width: `var(--ds-ref-space-${k})` }} />
      </li>
    ))}
  </ul>
);

const sizes = () => (
  <Stage>
    {(['sm', 'md', 'lg'] as const).map((s) => (
      <div className="row" key={s}>
        <code>{s}</code>
        <Button size={s}>Button</Button>
        <Button size={s} variant="secondary">Secondary</Button>
      </div>
    ))}
  </Stage>
);

const breakpoints = () => (
  <ul className="token-rows breakpoints">
    {Object.entries(dimension.breakpoint).filter(([k]) => !k.startsWith('$')).map(([k, t]) => {
      const value = (t as { $value: string }).$value;
      return (
        <li key={k}>
          <code className="token-name">{k}</code>
          <span className="token-use">{value} and up</span>
          <span className="bar" style={{ width: `${parseInt(value, 10) / 16}%` }} />
        </li>
      );
    })}
  </ul>
);

function MotionPlay() {
  const [on, setOn] = useState(false);
  const [duration, setDuration] = useState('enter');
  return (
    <Stage controls={<>
      <Pick label="Duration" values={['fast', 'press', 'enter', 'overlay']} value={duration} set={setDuration} />
      <Control label="Show"><Switch label="Panel" checked={on} onCheckedChange={setOn} /></Control>
    </>}>
      <div className="motion-panel" data-on={on || undefined} style={{ transitionDuration: `var(--ds-motion-duration-${duration})` }}>
        <strong>Enters from 0.96</strong><span>and fades, never from zero.</span>
      </div>
    </Stage>
  );
}

function Easing() {
  const [moved, setMoved] = useState(false);
  return (
    <Stage controls={<Control label="Compare"><Button size="sm" variant="secondary" onClick={() => setMoved(!moved)}>Play</Button></Control>}>
      {keys(base.motion.easing).map((k) => (
        <div className="lane" key={k}>
          <code>{k}</code>
          <div className="track" data-moved={moved || undefined}><div className="dot" style={{ transitionTimingFunction: `var(--ds-motion-easing-${k})` }} /></div>
        </div>
      ))}
    </Stage>
  );
}

const states = () => (
  <Stage>
    <div className="row"><Button variant="secondary">Hover me</Button><Button>Press me</Button><Button variant="secondary" disabled>Disabled</Button></div>
    <span className="hint">Hover changes the fill, pressing scales to 0.97, disabled shows not-allowed.</span>
  </Stage>
);
const focus = () => (
  <Stage>
    <div className="row"><Button variant="secondary">First</Button><div className="pick-select"><Input label="Second" /></div><Button>Third</Button></div>
    <span className="hint">Click inside, then press Tab to walk the focus ring.</span>
  </Stage>
);

const paths: Record<string, string> = {
  Check: 'M3.5 8.5 6.5 11.5 12.5 4.5', Minus: 'M3.5 8h9', Chevron: 'M4.5 6.5 8 10l3.5-3.5', Close: 'M4.5 4.5l7 7M11.5 4.5l-7 7', Alert: 'M8 4v5M8 11.5v.5',
};
const icons = () => (
  <div className="tiles">
    {Object.entries(paths).map(([name, d]) => (
      <figure key={name}>
        <div className="level"><svg width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg></div>
        <figcaption><code>{name}</code></figcaption>
      </figure>
    ))}
  </div>
);

const Stateless = (render: () => ReactNode) => () => <>{render()}</>;

export const demos: Record<string, () => React.JSX.Element> = {
  'colour-play': ColourPlay,
  'colour-surfaces': () => <Tokens property="bg" pick={['canvas', 'surface', 'overlay', 'muted']} />,
  'colour-text': () => <Tokens property="fg" pick={['neutral', 'primary', 'destructive', 'success', 'warning']} />,
  'colour-lines': () => <Tokens property="border" pick={['neutral', 'focus', 'primary', 'destructive']} />,
  'colour-status': () => <Tokens property="bg" pick={['solid', 'primary', 'destructive', 'success', 'warning', 'info']} />,
  'colour-ramps': Stateless(ramps),
  'type-play': TypePlay,
  'type-headings': () => <Styles list={['display', 'heading-lg', 'heading-md', 'title']} />,
  'type-body': () => <Styles list={['body-lg', 'body', 'label', 'caption']} />,
  'type-code': () => <Styles list={['code']} />,
  'radius-play': RadiusPlay,
  'radius-roles': Stateless(radii),
  'radius-nesting': Stateless(nesting),
  elevation: Stateless(elevation),
  'space-play': SpacePlay,
  'space-scale': Stateless(spaceScale),
  sizes: Stateless(sizes),
  breakpoints: Stateless(breakpoints),
  'motion-play': MotionPlay,
  easing: Easing,
  states: Stateless(states),
  focus: Stateless(focus),
  icons: Stateless(icons),
};
