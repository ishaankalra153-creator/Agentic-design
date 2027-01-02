/** Token documentation, read straight from the token files so it cannot drift from them. */
import { useState } from 'react';
import base from '../../tokens/semantic/base.json';
import light from '../../tokens/semantic/theme.light.json';
import dark from '../../tokens/semantic/theme.dark.json';
import { Badge, Button, Input, SegmentedControl, Select, Switch } from '../../src';
import { tokenRows } from '../expand.mjs';
import { read } from '../registry';

const flat = (json: object) => new Map(tokenRows(json).map(([name, value]) => [name.replace('--ds-', ''), String(value)]));
const themes = { light: flat(light), dark: flat(dark) };
const shared = flat(base);

// Token names contain hyphens, so references are matched by their hyphenated form.
const key = (reference: string) => reference.replace(/\./g, '-');

const traces: Record<string, { component: string; token: string }> = {
  'Primary button': { component: 'button', token: 'button-primary-bg-rest' },
  'Success badge': { component: 'badge', token: 'badge-success-bg-rest' },
  'Checked switch': { component: 'switch', token: 'switch-bg-checked' },
  'Card corner': { component: 'card', token: 'card-radius' },
};

function TokenTrace() {
  const [pick, setPick] = useState('Primary button');
  const { component, token } = traces[pick]!;
  const source = flat(JSON.parse(read(`tokens/component/${component}.json`)));
  const semantic = source.get(token)!;
  const inTheme = (mode: 'light' | 'dark') => themes[mode].get(key(semantic)) ?? shared.get(key(semantic))!;
  const lightValue = inTheme('light');
  const darkValue = inTheme('dark');
  return (
    <div className="example">
      <div className="canvas">
        <ol className="chain">
          <li><small>Component</small><code>--ds-{token}</code></li>
          <li><small>Semantic</small><code>{semantic}</code></li>
          {lightValue === darkValue
            ? <li><small>Primitive</small><code>{lightValue}</code></li>
            : <>
                <li><small>Light theme</small><code>{lightValue}</code></li>
                <li><small>Dark theme</small><code>{darkValue}</code></li>
              </>}
        </ol>
      </div>
      <div className="controls">
        <div className="control"><span>Follow</span><div className="segments">
          <SegmentedControl size="sm" aria-label="Token to follow" value={pick} onValueChange={setPick} options={Object.keys(traces).map((v) => ({ value: v, label: v }))} />
        </div></div>
      </div>
    </div>
  );
}

function NameAnatomy() {
  const parts = [['--ds', 'namespace'], ['button', 'component'], ['primary', 'variant or part'], ['bg', 'property'], ['hover', 'state']];
  const semantic = [['--ds', 'namespace'], ['color', 'category'], ['bg', 'property'], ['primary', 'role'], ['hover', 'modifier']];
  return (
    <div className="example">
      <div className="canvas">
        <small className="muted">Component token</small>
        <div className="anatomy">{parts.map(([code, label]) => <span key={label}><code>{code}</code><small>{label}</small></span>)}</div>
        <small className="muted">Semantic token</small>
        <div className="anatomy">{semantic.map(([code, label]) => <span key={label}><code>{code}</code><small>{label}</small></span>)}</div>
      </div>
    </div>
  );
}

function Mapping() {
  const [property, setProperty] = useState('bg');
  const rows = [...themes.light].filter(([name]) => name.startsWith(`color-${property}-`));
  return (
    <>
      <div className="cluster">
        <SegmentedControl size="sm" aria-label="Colour property" value={property} onValueChange={setProperty} options={[{ value: 'bg', label: 'Background' }, { value: 'fg', label: 'Foreground' }, { value: 'border', label: 'Border' }]} />
      </div>
      <div className="table-scroll tall" tabIndex={0}>
        <table>
          <thead><tr><th>Semantic token</th><th>Light</th><th>Dark</th></tr></thead>
          <tbody>
            {rows.map(([name, value]) => (
              <tr key={name}>
                <td><code>{name.replace('color-', 'color.').replace(`${property}-`, `${property}.`).replace(/-([a-z]+)$/, '.$1')}</code></td>
                {([value, themes.dark.get(name)!] as const).map((primitive, i) => (
                  <td key={i}>
                    <span className="dot-swatch" style={{ background: primitive === 'color.transparent' ? 'transparent' : `var(--ds-ref-${primitive.replace(/\./g, '-')})` }} />
                    <code>{primitive.replace('color.', '')}</code>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Screen() {
  return (
    <div className="app">
      <div className="app-head"><span className="app-title">Booking WF-2041</span><Badge variant="success" dot>Confirmed</Badge></div>
      <div className="app-body">
        <Input label="Passenger email" defaultValue="priya.raman@example.com" />
        <Switch label="Send gate changes by text" defaultChecked side="end" />
      </div>
      <div className="app-foot"><span className="muted">Saved 2 min ago</span><div className="cluster"><Button size="sm" variant="secondary">View itinerary</Button><Button size="sm">Save</Button></div></div>
    </div>
  );
}

function Theming() {
  return (
    <div className="example">
      <div className="canvas">
        <div className="cols">
          {(['light', 'dark'] as const).map((mode) => (
            <div key={mode} className="theme-pane col" data-theme={mode}>
              <small className="muted">data-theme="{mode}"</small>
              <Screen />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ComponentTokens() {
  const names = ['button', 'input', 'switch', 'badge', 'card', 'dialog', 'tabs', 'table', 'toast'];
  const [name, setName] = useState('button');
  const rows = [...flat(JSON.parse(read(`tokens/component/${name}.json`)))];
  return (
    <>
      <Select label="Component" value={name} onValueChange={(next) => next && setName(next)} options={names.map((n) => ({ value: n, label: n }))} />
      <div className="table-scroll tall" tabIndex={0}>
        <table>
          <thead><tr><th>Component token</th><th>Semantic token</th></tr></thead>
          <tbody>{rows.map(([n, v]) => <tr key={n}><td><code>--ds-{n}</code></td><td><code>{v}</code></td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}

export const tokenDemos = {
  'token-trace': TokenTrace,
  'token-names': NameAnatomy,
  'token-mapping': Mapping,
  'token-components': ComponentTokens,
  'token-theming': Theming,
};
