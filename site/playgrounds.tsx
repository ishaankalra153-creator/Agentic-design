import { useState, type ReactNode } from 'react';
import {
  ActionSheet, AlertDialog, BottomSheet, Fab, TabBar, TopBar,
  DatePicker, ListGroup, ListRow, SearchBar, Snackbar, TimePicker, WheelPicker,
  Breadcrumb, Combobox, Drawer, EmptyState, NumberField, Pagination, Progress, Skeleton, Table, ToggleGroup,
  Accordion, Alert, Avatar, Badge, Button, Card, CardDescription, CardTitle, Checkbox, Dialog, DialogClose, Input, Menu, Popover,
  RadioGroup, SegmentedControl, Select, Slider, Switch, Tabs, Textarea, Tooltip, useToast,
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
const toggle = { size: ['md', 'sm'], side: ['start', 'end'], description: false, disabled: false };
const tabs = { variant: ['underline', 'segmented'], disabledSecondTab: false };
const select = { disabled: false };
const menu = { align: ['start', 'center', 'end'] };
const card = { variant: ['outlined', 'raised'] };
const toast = { variant: ['default', 'success', 'destructive'] };

const badge = { variant: ['neutral', 'primary', 'success', 'warning', 'destructive'], dot: false };
const avatar = { size: ['md', 'sm', 'lg'] };
const tooltip = { side: ['top', 'bottom', 'left', 'right'], shortcut: false };
const popover = { side: ['bottom', 'top', 'left', 'right'], align: ['center', 'start', 'end'] };
const accordion = { multiple: false };
const radio = { disabled: false, error: false };
const segmented = { size: ['md', 'sm'] };
const slider = { showValue: true, disabled: false };
const textarea = { disabled: false, error: false };
const alert = { variant: ['info', 'success', 'warning', 'destructive'] };
const radios = [{ value: 'solo', label: 'Solo' }, { value: 'team', label: 'Team' }];
const views = [{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }];
const faqs = [{ value: 'a', title: 'When am I billed?', content: 'Monthly.' }, { value: 'b', title: 'Can I cancel?', content: 'At any time.' }];

function ToastDemo({ v }: { v: Values }) {
  const { toast: show } = useToast();
  return <Button variant="secondary" onClick={() => show({ title: 'Changes saved', variant: v.variant as 'success' })}>Show toast</Button>;
}

function PaginationDemo({ v }: { v: Values }) {
  const [page, setPage] = useState(3);
  return <Pagination label="Preview pages" page={page} pageCount={12} onPageChange={setPage} size={v.size as 'md'} />;
}
const cityOptions = [{ value: 'del', label: 'Delhi' }, { value: 'mum', label: 'Mumbai' }, { value: 'pun', label: 'Pune' }];
const styles = [{ value: 'b', label: 'Bold' }, { value: 'i', label: 'Italic' }];
const crumbs = [{ label: 'Home', href: '#' }, { label: 'Projects', href: '#' }, { label: 'Design', href: '#' }, { label: 'Icons' }];
const multiple = { multiple: false, disabled: false };
const numberSpec = { size: ['md', 'sm'], disabled: false };
const toggles = { size: ['md', 'sm'], multiple: false, disabled: false };
const progressSpec = { tone: ['default', 'success', 'destructive'], size: ['md', 'sm'] };
const skeletonSpec = { shape: ['text', 'block', 'circle'] };
const emptySpec = { size: ['md', 'sm'] };
const tableSpec = { density: ['comfortable', 'compact'], selectable: false, loading: false };
const pageSpec = { size: ['md', 'sm'] };
const drawerSpec = { side: ['right', 'left', 'bottom'], size: ['md', 'sm', 'lg'] };

const os = ['ios', 'android'];
const topSpec = { platform: os, largeTitle: false };
const tabSpec = { platform: os };
const sheetSpec = { platform: os };
const fabSpec = { size: ['md', 'lg'], extended: false };
const Dot = () => <span aria-hidden="true">●</span>;
const destinations = [{ value: 'home', label: 'Home', icon: <Dot /> }, { value: 'search', label: 'Search', icon: <Dot /> }, { value: 'you', label: 'You', icon: <Dot /> }];
const twoChoices = [{ label: 'Delete', role: 'destructive' as const }, { label: 'Cancel', role: 'cancel' as const }];

function SnackbarDemo({ v }: { v: Values }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Show message</Button>
      <Snackbar platform={v.platform as 'ios'} open={open} onOpenChange={setOpen} message="Saved" />
    </>
  );
}
function WheelDemo({ v }: { v: Values }) {
  const [value, setValue] = useState('3');
  return <div className="stack"><WheelPicker platform={v.platform as 'ios'} label="Guests" value={value} onValueChange={setValue} options={['1', '2', '3', '4', '5', '6'].map((n) => ({ value: n, label: n }))} /></div>;
}

const specs: Record<string, Spec> = {
  list: {
    controls: sheetSpec,
    render: (v) => <div className="phone"><ListGroup platform={v.platform as 'ios'} header="Settings"><ListRow title="Profile" onPress={() => {}} /><ListRow title="Language" trailing="English" /></ListGroup></div>,
    code: (v) => `<ListGroup header="Settings"${attrs(v, sheetSpec)}>\n  <ListRow title="Profile" onPress={open} />\n</ListGroup>`,
  },
  'search-bar': {
    controls: sheetSpec,
    render: (v) => <div className="stack"><SearchBar label="Preview search" platform={v.platform as 'ios'} /></div>,
    code: (v) => `<SearchBar onValueChange={setQuery}${attrs(v, sheetSpec)} />`,
  },
  snackbar: {
    controls: sheetSpec,
    render: (v) => <SnackbarDemo v={v} />,
    code: (v) => `<Snackbar open={open} onOpenChange={setOpen} message="Saved"${attrs(v, sheetSpec)} />`,
  },
  'wheel-picker': {
    controls: sheetSpec,
    render: (v) => <WheelDemo v={v} />,
    code: (v) => `<WheelPicker label="Guests" options={options} value={value} onValueChange={setValue}${attrs(v, sheetSpec)} />`,
  },
  'date-picker': {
    controls: sheetSpec,
    render: (v) => <div className="stack"><DatePicker label="Date" platform={v.platform as 'ios'} /></div>,
    code: (v) => `<DatePicker label="Date"${attrs(v, sheetSpec)} />`,
  },
  'time-picker': {
    controls: sheetSpec,
    render: (v) => <div className="stack"><TimePicker label="Time" platform={v.platform as 'ios'} /></div>,
    code: (v) => `<TimePicker label="Time"${attrs(v, sheetSpec)} />`,
  },
  'top-bar': {
    controls: topSpec,
    render: (v) => <div className="phone"><TopBar platform={v.platform as 'ios'} largeTitle={Boolean(v.largeTitle)} title="Inbox" onBack={() => {}} /></div>,
    code: (v) => `<TopBar title="Inbox" onBack={back}${attrs(v, topSpec)} />`,
  },
  'tab-bar': {
    controls: tabSpec,
    render: (v) => <div className="phone"><TabBar label="Preview sections" platform={v.platform as 'ios'} items={destinations} /></div>,
    code: (v) => `<TabBar items={items}${attrs(v, tabSpec)} />`,
  },
  'bottom-sheet': {
    controls: sheetSpec,
    render: (v) => <BottomSheet platform={v.platform as 'ios'} title="Filters" description="Narrow the list." trigger={<Button variant="secondary">Open sheet</Button>} />,
    code: (v) => `<BottomSheet title="Filters" trigger={<Button>Open sheet</Button>}${attrs(v, sheetSpec)} />`,
  },
  'action-sheet': {
    controls: sheetSpec,
    render: (v) => <ActionSheet platform={v.platform as 'ios'} title="Photo" actions={[{ label: 'Share' }, { label: 'Delete', destructive: true }]} trigger={<Button variant="secondary">Open actions</Button>} />,
    code: (v) => `<ActionSheet title="Photo" actions={actions}${attrs(v, sheetSpec)} />`,
  },
  'alert-dialog': {
    controls: sheetSpec,
    render: (v) => <AlertDialog platform={v.platform as 'ios'} title="Delete draft?" actions={twoChoices} trigger={<Button variant="secondary">Open alert</Button>} />,
    code: (v) => `<AlertDialog title="Delete draft?" actions={actions}${attrs(v, sheetSpec)} />`,
  },
  fab: {
    controls: fabSpec,
    render: (v) => <Fab label="Compose" icon={<Dot />} size={v.size as 'md'} extended={Boolean(v.extended)} />,
    code: (v) => `<Fab label="Compose" icon={<Plus />}${attrs(v, fabSpec)} />`,
  },

  combobox: {
    controls: multiple,
    render: (v) => <div className="stack"><Combobox key={String(v.multiple)} label="City" options={cityOptions} multiple={Boolean(v.multiple)} disabled={Boolean(v.disabled)} placeholder="Search" /></div>,
    code: (v) => `<Combobox label="City" options={cities}${attrs(v, multiple)} />`,
  },
  'number-field': {
    controls: numberSpec,
    render: (v) => <div className="stack"><NumberField label="Seats" defaultValue={5} min={1} size={v.size as 'md'} disabled={Boolean(v.disabled)} /></div>,
    code: (v) => `<NumberField label="Seats" defaultValue={5} min={1}${attrs(v, numberSpec)} />`,
  },
  'toggle-group': {
    controls: toggles,
    render: (v) => <ToggleGroup key={String(v.multiple)} aria-label="Text style" options={styles} size={v.size as 'md'} multiple={Boolean(v.multiple)} disabled={Boolean(v.disabled)} />,
    code: (v) => `<ToggleGroup aria-label="Text style" options={styles}${attrs(v, toggles)} />`,
  },
  progress: {
    controls: progressSpec,
    render: (v) => <div className="stack"><Progress label="Uploading" value={64} tone={v.tone as 'default'} size={v.size as 'md'} /></div>,
    code: (v) => `<Progress label="Uploading" value={64}${attrs(v, progressSpec)} />`,
  },
  skeleton: {
    controls: skeletonSpec,
    render: (v) => <div className="stack"><Skeleton shape={v.shape as 'text'} lines={v.shape === 'text' ? 3 : 1} /></div>,
    code: (v) => `<Skeleton${attrs(v, skeletonSpec)}${v.shape === 'text' ? ' lines={3}' : ''} />`,
  },
  'empty-state': {
    controls: emptySpec,
    render: (v) => <EmptyState headingLevel={2} size={v.size as 'md'} title="No projects yet" description="Create one to start tracking work." actions={<Button size="sm">New project</Button>} />,
    code: (v) => `<EmptyState${attrs(v, emptySpec)}\n  title="No projects yet"\n  description="Create one to start tracking work."\n  actions={<Button size="sm">New project</Button>}\n/>`,
  },
  table: {
    controls: tableSpec,
    render: (v) => (
      <Table
        caption="Files" density={v.density as 'compact'} selectable={Boolean(v.selectable)} loading={Boolean(v.loading)}
        rows={[{ id: '1', name: 'Brief.pdf', size: '220 KB' }, { id: '2', name: 'Logo.svg', size: '12 KB' }]} rowKey={(r) => r.id}
        columns={[{ key: 'name', header: 'Name', sortValue: (r) => r.name }, { key: 'size', header: 'Size', align: 'end' }]}
      />
    ),
    code: (v) => `<Table caption="Files" columns={columns} rows={rows} rowKey={(r) => r.id}${attrs(v, tableSpec)} />`,
  },
  pagination: {
    controls: pageSpec,
    render: (v) => <PaginationDemo v={v} />,
    code: (v) => `<Pagination page={page} pageCount={12} onPageChange={setPage}${attrs(v, pageSpec)} />`,
  },
  breadcrumb: {
    controls: { collapse: false },
    render: (v) => <Breadcrumb label="Preview breadcrumb" items={crumbs} maxItems={v.collapse ? 3 : 4} onNavigate={() => {}} />,
    code: (v) => `<Breadcrumb items={items}${v.collapse ? ' maxItems={3}' : ''} />`,
  },
  drawer: {
    controls: drawerSpec,
    render: (v) => <Drawer side={v.side as 'right'} size={v.size as 'md'} title="Filters" description="Narrow the list." trigger={<Button variant="secondary">Open drawer</Button>} />,
    code: (v) => `<Drawer title="Filters" trigger={<Button>Open drawer</Button>}${attrs(v, drawerSpec)}>\n  …\n</Drawer>`,
  },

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
    render: (v) => (
      <div className="stack">
        <Switch label="Notifications" size={v.size as 'md'} side={v.side as 'start'} disabled={Boolean(v.disabled)} description={v.description ? 'Mentions and replies.' : undefined} defaultChecked />
      </div>
    ),
    code: (v) => `<Switch label="Notifications"${attrs(v, { size: toggle.size, side: toggle.side, disabled: false })}${v.description ? ' description="Mentions and replies."' : ''} />`,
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
    controls: tabs,
    render: (v) => <Tabs aria-label="Sections" variant={v.variant as 'underline'} items={items.map((item, i) => ({ ...item, disabled: i === 1 && Boolean(v.disabledSecondTab) }))} />,
    code: (v) => `<Tabs${attrs(v, { variant: tabs.variant })}\n  aria-label="Sections"\n  items={[\n    { value: 'a', label: 'Overview', content: 'Summary.' },\n    { value: 'b', label: 'Activity', content: 'Changes.'${v.disabledSecondTab ? ', disabled: true' : ''} },\n  ]}\n/>`,
  },
  card: {
    controls: card,
    render: (v) => <Card variant={v.variant as 'outlined'}><CardTitle as="h2">Team plan</CardTitle><CardDescription>Shared libraries and roles.</CardDescription></Card>,
    code: (v) => `<Card${attrs(v, card)}>\n  <CardTitle>Team plan</CardTitle>\n  <CardDescription>Shared libraries and roles.</CardDescription>\n</Card>`,
  },
  badge: {
    controls: badge,
    render: (v) => <Badge {...(v as object)}>Published</Badge>,
    code: (v) => `<Badge${attrs(v, badge)}>Published</Badge>`,
  },
  avatar: {
    controls: avatar,
    render: (v) => <Avatar name="Asha Rao" size={v.size as 'md'} />,
    code: (v) => `<Avatar name="Asha Rao"${attrs(v, avatar)} />`,
  },
  tooltip: {
    controls: tooltip,
    render: (v) => <Tooltip content="Search" side={v.side as 'top'} shortcut={v.shortcut ? ['⌘', 'K'] : undefined}><Button variant="secondary">Hover or focus me</Button></Tooltip>,
    code: (v) => `<Tooltip content="Search"${v.side === 'top' ? '' : ` side="${v.side}"`}${v.shortcut ? " shortcut={['⌘', 'K']}" : ''}>\n  <Button variant="secondary">Search</Button>\n</Tooltip>`,
  },
  popover: {
    controls: popover,
    render: (v) => <Popover side={v.side as 'top'} align={v.align as 'start'} trigger={<Button variant="secondary">Open popover</Button>} title="Share project" description="Anyone with the link can view." />,
    code: (v) => `<Popover${attrs(v, popover)}\n  trigger={<Button variant="secondary">Open popover</Button>}\n  title="Share project"\n  description="Anyone with the link can view."\n/>`,
  },
  accordion: {
    controls: accordion,
    render: (v) => <Accordion key={String(v.multiple)} headingLevel="h2" multiple={Boolean(v.multiple)} items={faqs} />,
    code: (v) => `<Accordion${attrs(v, accordion)} items={items} />`,
  },
  'radio-group': {
    controls: radio,
    render: (v) => <RadioGroup label="Plan" options={radios} defaultValue="team" disabled={Boolean(v.disabled)} error={v.error ? 'Choose a plan.' : undefined} />,
    code: (v) => `<RadioGroup label="Plan" options={options}${attrs(v, { disabled: false })}${v.error ? ' error="Choose a plan."' : ''} />`,
  },
  'segmented-control': {
    controls: segmented,
    render: (v) => <SegmentedControl aria-label="View" size={v.size as 'md'} options={views} />,
    code: (v) => `<SegmentedControl aria-label="View" options={options}${attrs(v, segmented)} />`,
  },
  slider: {
    controls: slider,
    render: (v) => <Slider label="Volume" defaultValue={40} showValue={Boolean(v.showValue)} disabled={Boolean(v.disabled)} />,
    code: (v) => `<Slider label="Volume" defaultValue={40}${v.showValue ? '' : ' showValue={false}'}${v.disabled ? ' disabled' : ''} />`,
  },
  textarea: {
    controls: textarea,
    render: (v) => <Textarea label="Feedback" disabled={Boolean(v.disabled)} error={v.error ? 'Write at least one sentence.' : undefined} />,
    code: (v) => `<Textarea label="Feedback"${v.disabled ? ' disabled' : ''}${v.error ? ' error="Write at least one sentence."' : ''} />`,
  },
  alert: {
    controls: alert,
    render: (v) => <Alert variant={v.variant as 'info'} title="Your trial ends in 3 days">Add a payment method to keep your projects.</Alert>,
    code: (v) => `<Alert${attrs(v, alert)} title="Your trial ends in 3 days">\n  Add a payment method to keep your projects.\n</Alert>`,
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
        {Object.entries(spec.controls).map(([key, control]) => (
          <div className="control" key={key}>
            {typeof control === 'boolean' ? (
              <Switch label={key} checked={Boolean(values[key])} onCheckedChange={(on) => set(key, on)} />
            ) : (
              <>
                <span>{key}</span>
                <div className="segments">
                  <SegmentedControl size="sm" aria-label={key} value={String(values[key])} onValueChange={(v) => set(key, v)} options={control.map((o) => ({ value: o, label: o }))} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <Code code={spec.code(values)} label="Usage.tsx" />
    </div>
  );
}
