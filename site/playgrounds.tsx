import { useState, type ReactNode } from 'react';
import {
  Button, Card, CardDescription, CardTitle, Checkbox, Dialog, DialogClose, Input, Menu, Select, Switch, Tabs, useToast,
} from '../src';
import { Code } from './Code';

type Control = readonly string[] | boolean;
type Values = Record<string, string | boolean>;
type Spec = { controls: Record<string, Control>; render: (v: Values) => ReactNode; code: (v: Values) => string };

/** JSX attributes that differ from the component's default. */
const attrs = (v: Values, controls: Record<string, Control>) =>
  Object.entries(controls)
    .map(([key, control]) => {
      const value = v[key];
      if (typeof control === 'boolean') return value ? ` ${key}` : '';
      return value === control[0] ? '' : ` ${key}="${value}"`;
    })
    .join('');

const options = [{ value: 'in', label: 'India' }, { value: 'eu', label: 'Europe' }];
const groups = [[{ label: 'Rename' }], [{ label: 'Delete', variant: 'destructive' as const }]];
const items = [{ value: 'a', label: 'Overview', content: 'Summary.' }, { value: 'b', label: 'Activity', content: 'Changes.' }];

/* The first value of each list is the component's default. */
const button = { variant: ['primary', 'secondary', 'ghost', 'destructive'], size: ['md', 'sm', 'lg'], loading: false, disabled: false };
const input = { disabled: false, readOnly: false };
const checkbox = { indeterminate: false, disabled: false };
const toggle = { disabled: false, readOnly: false };
const select = { disabled: false };
const menu = { align: ['start', 'center', 'end'] };
const card = { variant: ['outlined', 'raised'] };
const toast = { variant: ['default', 'success', 'destructive'] };

function ToastDemo({ v }: { v: Values }) {
  const { toast: show } = useToast();
  return <Button variant="secondary" onClick={() => show({ title: 'Changes saved', variant: v.variant as 'success' })}>Show toast</Button>;
}

const specs: Record<string, Spec> = {
  button: {
    controls: button,
    render: (v) => <Button {...(v as object)}>Create project</Button>,
    code: (v) => `<Button${attrs(v, button)}>Create project</Button>`,
  },
  input: {
    controls: { ...input, error: false, description: false },
    render: (v) => <Input label="Email" disabled={Boolean(v.disabled)} readOnly={Boolean(v.readOnly)} error={v.error ? 'Enter your email.' : undefined} description={v.description ? 'We send receipts here.' : undefined} />,
    code: (v) => `<Input label="Email"${attrs(v, input)}${v.description ? ' description="We send receipts here."' : ''}${v.error ? ' error="Enter your email."' : ''} />`,
  },
  checkbox: {
    controls: checkbox,
    render: (v) => <Checkbox label="Share usage data" {...(v as object)} />,
    code: (v) => `<Checkbox label="Share usage data"${attrs(v, checkbox)} />`,
  },
  switch: {
    controls: toggle,
    render: (v) => <Switch label="Notifications" {...(v as object)} />,
    code: (v) => `<Switch label="Notifications"${attrs(v, toggle)} />`,
  },
  select: {
    controls: { ...select, error: false },
    render: (v) => <Select label="Region" options={options} disabled={Boolean(v.disabled)} error={v.error ? 'Choose a region.' : undefined} />,
    code: (v) => `const options = [{ value: 'in', label: 'India' }, { value: 'eu', label: 'Europe' }];\n\n<Select label="Region" options={options}${attrs(v, select)}${v.error ? ' error="Choose a region."' : ''} />`,
  },
  dialog: {
    controls: { description: true, footer: true },
    render: (v) => (
      <Dialog
        trigger={<Button variant="secondary">Open dialog</Button>}
        title="Archive project?"
        description={v.description ? 'You can restore it later.' : undefined}
        footer={v.footer ? <DialogClose render={<Button />}>Archive</DialogClose> : undefined}
      />
    ),
    code: (v) => `<Dialog\n  trigger={<Button variant="secondary">Open dialog</Button>}\n  title="Archive project?"${v.description ? '\n  description="You can restore it later."' : ''}${v.footer ? '\n  footer={<DialogClose render={<Button />}>Archive</DialogClose>}' : ''}\n/>`,
  },
  menu: {
    controls: menu,
    render: (v) => <Menu trigger={<Button variant="secondary">Actions</Button>} groups={groups} align={v.align as 'start'} />,
    code: (v) => `<Menu\n  trigger={<Button variant="secondary">Actions</Button>}\n  groups={groups}${attrs(v, menu)}\n/>`,
  },
  tabs: {
    controls: { disabledSecondTab: false },
    render: (v) => <Tabs aria-label="Sections" items={items.map((item, i) => ({ ...item, disabled: i === 1 && Boolean(v.disabledSecondTab) }))} />,
    code: (v) => `<Tabs\n  aria-label="Sections"\n  items={[\n    { value: 'a', label: 'Overview', content: 'Summary.' },\n    { value: 'b', label: 'Activity', content: 'Changes.'${v.disabledSecondTab ? ', disabled: true' : ''} },\n  ]}\n/>`,
  },
  card: {
    controls: card,
    render: (v) => <Card variant={v.variant as 'outlined'}><CardTitle as="h2">Team plan</CardTitle><CardDescription>Shared libraries and roles.</CardDescription></Card>,
    code: (v) => `<Card${attrs(v, card)}>\n  <CardTitle>Team plan</CardTitle>\n  <CardDescription>Shared libraries and roles.</CardDescription>\n</Card>`,
  },
  toast: {
    controls: toast,
    render: (v) => <ToastDemo v={v} />,
    code: (v) => `const { toast } = useToast();\n\ntoast({ title: 'Changes saved'${v.variant === 'default' ? '' : `, variant: '${v.variant}'`} });`,
  },
};

export function Playground({ name }: { name: string }) {
  const spec = specs[name]!;
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(Object.entries(spec.controls).map(([k, c]) => [k, typeof c === 'boolean' ? c : c[0]!])),
  );
  const set = (key: string, value: string | boolean) => setValues((v) => ({ ...v, [key]: value }));
  return (
    <div className="example playground">
      <div className="canvas">{spec.render(values)}</div>
      <div className="controls">
        {Object.entries(spec.controls).map(([key, control]) =>
          typeof control === 'boolean' ? (
            <div className="control" key={key}>
              <Switch label={key} checked={Boolean(values[key])} onCheckedChange={(on) => set(key, on)} />
            </div>
          ) : (
            <fieldset className="control" key={key}>
              <legend>{key}</legend>
              <div className="segments">
                {control.map((option) => (
                  <Button key={option} size="sm" variant={values[key] === option ? 'secondary' : 'ghost'} aria-pressed={values[key] === option} onClick={() => set(key, option)}>
                    {option}
                  </Button>
                ))}
              </div>
            </fieldset>
          ),
        )}
      </div>
      <Code code={spec.code(values)} />
    </div>
  );
}
