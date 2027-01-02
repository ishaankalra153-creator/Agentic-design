import { useState, type ReactNode } from 'react';
import {
  ActionSheet, AlertDialog, BottomSheet, Fab, TabBar, TopBar,
  DatePicker, ListGroup, ListRow, SearchBar, Snackbar, TimePicker, WheelPicker,
  Breadcrumb, Combobox, Drawer, EmptyState, NumberField, Pagination, Progress, Skeleton, Table, ToggleGroup,
  Accordion, Alert, Avatar, Badge, Button, Card, CardDescription, CardTitle, Checkbox, Dialog, DialogClose, Input, Menu, Popover,
  RadioGroup, SegmentedControl, Select, Slider, Switch, Tabs, Textarea, Tooltip, useToast,
  ButtonGroup, CodeBlock, Command, Kbd, OTPInput, Spinner, Steps, Chart, Collapsible, ColorPicker, DateRangePicker, Divider, ImageView, Link, MiddleTruncate, ScrollArea, Tree,
  BackIcon, HomeIcon, PlusIcon, SearchIcon, UserIcon,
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

const options = [{ value: 'progress', label: 'In progress' }, { value: 'review', label: 'In review' }, { value: 'done', label: 'Done' }];
const groups = [[{ label: 'Copy link' }, { label: 'Duplicate' }], [{ label: 'Delete issue', variant: 'destructive' as const }]];
const items = [{ value: 'a', label: 'Overview', content: 'Cut checkout from five steps to two.' }, { value: 'b', label: 'Issues', count: 18, content: '12 done, 4 in progress, 2 blocked.' }];

/* The first value of each list is the component's default. */
const button = { variant: ['primary', 'secondary', 'tertiary', 'ghost', 'destructive'], size: ['md', 'sm', 'lg'], fullWidth: false, loading: false, disabled: false };
const input = { size: ['md', 'sm', 'lg'], disabled: false, readOnly: false, optional: false };
const checkbox = { variant: ['default', 'card'], indeterminate: false, disabled: false };
const toggle = { size: ['md', 'sm'], side: ['start', 'end'], description: false, loading: false, disabled: false };
const tabs = { variant: ['underline', 'segmented'], disabledSecondTab: false };
const select = { disabled: false };
const menu = { align: ['start', 'center', 'end'] };
const card = { variant: ['outlined', 'raised', 'plain'], selected: false };
const toast = { variant: ['default', 'success', 'warning', 'destructive'] };

const badge = { variant: ['neutral', 'primary', 'success', 'warning', 'destructive', 'info', 'violet', 'sky', 'teal', 'plum', 'crimson'], appearance: ['subtle', 'surface', 'outline', 'dashed', 'solid'], size: ['md', 'sm', 'inline'], dot: false, loading: false };
const avatar = { size: ['md', 'xs', 'sm', 'lg', 'xl'], shape: ['circle', 'square'], status: ['none', 'online', 'away', 'busy', 'offline'] };
const tooltip = { side: ['top', 'bottom', 'left', 'right'], shortcut: false };
const popover = { side: ['bottom', 'top', 'left', 'right'], align: ['center', 'start', 'end'] };
const accordion = { variant: ['joined', 'separate', 'plain'], size: ['md', 'sm'], side: ['end', 'start'], indicator: ['chevron', 'plus'], multiple: false };
const radio = { variant: ['default', 'card'], orientation: ['vertical', 'horizontal'], disabled: false, error: false };
const segmented = { size: ['md', 'sm'] };
const slider = { showValue: true, disabled: false };
const textarea = { disabled: false, error: false };
const alert = { variant: ['info', 'neutral', 'success', 'warning', 'destructive'], layout: ['default', 'banner'], loading: false };
const group = { variant: ['secondary', 'primary', 'tertiary'], size: ['md', 'sm'] };
const kbd = { command: true };
const spinner = { size: ['sm', 'md', 'lg'] };
const otp = { size: ['md', 'sm'], mask: false, disabled: false, error: false };
const command = { loading: false };
const codeBlock = { lineNumbers: false };
const tree = { checkable: false };
const chart = { type: ['bars', 'lines'], legend: true, loading: false };
const imageView = { framed: false, zoom: false, fit: ['cover', 'contain'] };
const truncate = { tail: ['8', '4', '12'] };
const collapsible = { variant: ['plain', 'card'], disabled: false };
const range = { disabled: false };
const color = { disabled: false };
const scroll = { fade: false };
const divider = { variant: ['solid', 'dashed'], align: ['center', 'start', 'end'] };
const link = { variant: ['inline', 'standalone', 'muted'], external: false };
const treeItems = [{ id: 'g', label: 'Guides', children: [{ id: 'q', label: 'quickstart.mdx' }, { id: 'r', label: 'redirects.mdx' }] }, { id: 'd', label: 'docs.json' }];
const chartSeries = [{ key: 'a', label: 'Web' }, { key: 'b', label: 'Mobile' }];
const chartData = [['Mon', 40, 22], ['Tue', 52, 30], ['Wed', 47, 35], ['Thu', 63, 41], ['Fri', 58, 38]].map(([label, a, b]) => ({ label: String(label), values: { a: Number(a), b: Number(b) } }));
const preview = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f7dbe6"/><path d="M0 360L190 150l120 130 80-80 250 160z" fill="#5d4b98"/></svg>')}`;
const steps = { variant: ['timeline', 'cards'], orientation: ['vertical', 'horizontal'] };
const commands = [{ label: 'Actions', items: [{ id: 'new', label: 'Create issue', icon: <PlusIcon />, shortcut: ['C'] }, { id: 'find', label: 'Search issues', icon: <SearchIcon /> }] }];
const stepItems = [{ title: 'Trip', description: 'Dates and fare' }, { title: 'Travellers', description: 'Names and seats' }, { title: 'Payment', description: 'Card or transfer' }];

function CommandDemo({ v }: { v: Values }) {
  const [open, setOpen] = useState(false);
  return <Command title="Command menu" groups={commands} loading={Boolean(v.loading)} open={open} onOpenChange={setOpen} trigger={<Button variant="secondary">Open command menu</Button>} />;
}
const radios = [{ value: 'saver', label: 'Saver', description: 'Cabin bag only', meta: '$612' }, { value: 'flex', label: 'Flex', description: 'Checked bag, one change', meta: '$742' }];
const views = [{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }];
const faqs = [{ value: 'a', title: 'Baggage', content: 'One cabin bag and one checked bag.' }, { value: 'b', title: 'Changes and refunds', content: 'One free change up to 24 hours before.' }];

function ToastDemo({ v }: { v: Values }) {
  const { toast: show } = useToast();
  return <Button variant="secondary" onClick={() => show({ title: 'Itinerary shared', variant: v.variant as 'success' })}>Show toast</Button>;
}

function PaginationDemo({ v }: { v: Values }) {
  const [page, setPage] = useState(3);
  return <Pagination label="Preview pages" page={page} pageCount={12} onPageChange={setPage} size={v.size as 'md'} />;
}
const cityOptions = [{ value: 'LIS', label: 'Lisbon (LIS)' }, { value: 'BLR', label: 'Bengaluru (BLR)' }, { value: 'BER', label: 'Berlin (BER)' }];
const styles = [{ value: 'wifi', label: 'Wi-Fi' }, { value: 'breakfast', label: 'Breakfast' }];
const crumbs = [{ label: 'Wayfare Labs', href: '#' }, { label: 'Mobile app', href: '#' }, { label: 'Sprint 14', href: '#' }, { label: 'MOB-412' }];
const multiple = { multiple: false, disabled: false };
const numberSpec = { size: ['md', 'sm'], disabled: false };
const toggles = { size: ['md', 'sm'], multiple: false, disabled: false };
const progressSpec = { tone: ['default', 'success', 'warning', 'destructive'], size: ['md', 'sm'] };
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
const destinations = [{ value: 'home', label: 'Home', icon: <HomeIcon variant="outline" /> }, { value: 'search', label: 'Search', icon: <SearchIcon variant="outline" /> }, { value: 'you', label: 'You', icon: <UserIcon variant="outline" /> }];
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
    render: (v) => <Fab label="Compose" icon={<PlusIcon />} size={v.size as 'md'} extended={Boolean(v.extended)} />,
    code: (v) => `<Fab label="Compose" icon={<Plus />}${attrs(v, fabSpec)} />`,
  },

  combobox: {
    controls: multiple,
    render: (v) => <div className="stack"><Combobox key={String(v.multiple)} label="Airport" options={cityOptions} multiple={Boolean(v.multiple)} disabled={Boolean(v.disabled)} placeholder="Search" /></div>,
    code: (v) => `<Combobox label="Airport" options={airports}${attrs(v, multiple)} />`,
  },
  'number-field': {
    controls: numberSpec,
    render: (v) => <div className="stack"><NumberField label="Travellers" defaultValue={5} min={1} size={v.size as 'md'} disabled={Boolean(v.disabled)} /></div>,
    code: (v) => `<NumberField label="Travellers" defaultValue={5} min={1}${attrs(v, numberSpec)} />`,
  },
  'toggle-group': {
    controls: toggles,
    render: (v) => <ToggleGroup key={String(v.multiple)} aria-label="Filters" options={styles} size={v.size as 'md'} multiple={Boolean(v.multiple)} disabled={Boolean(v.disabled)} />,
    code: (v) => `<ToggleGroup aria-label="Filters" options={filters}${attrs(v, toggles)} />`,
  },
  progress: {
    controls: progressSpec,
    render: (v) => <div className="stack"><Progress label="visa-letter.pdf" value={64} tone={v.tone as 'default'} size={v.size as 'md'} /></div>,
    code: (v) => `<Progress label="visa-letter.pdf" value={64}${attrs(v, progressSpec)} />`,
  },
  skeleton: {
    controls: skeletonSpec,
    render: (v) => <div className="stack"><Skeleton shape={v.shape as 'text'} lines={v.shape === 'text' ? 3 : 1} /></div>,
    code: (v) => `<Skeleton${attrs(v, skeletonSpec)}${v.shape === 'text' ? ' lines={3}' : ''} />`,
  },
  'empty-state': {
    controls: emptySpec,
    render: (v) => <EmptyState headingLevel={2} size={v.size as 'md'} title="No trips yet" description="Itineraries and receipts collect here." actions={<Button size="sm">New trip</Button>} />,
    code: (v) => `<EmptyState${attrs(v, emptySpec)}\n  title="No trips yet"\n  description="Itineraries and receipts collect here."\n  actions={<Button size="sm">New trip</Button>}\n/>`,
  },
  table: {
    controls: tableSpec,
    render: (v) => (
      <Table
        caption="Travel documents" density={v.density as 'compact'} selectable={Boolean(v.selectable)} loading={Boolean(v.loading)}
        rows={[{ id: '1', name: 'boarding-pass.pdf', size: '220 KB' }, { id: '2', name: 'visa-letter.pdf', size: '12 KB' }]} rowKey={(r) => r.id}
        columns={[{ key: 'name', header: 'Name', sortValue: (r) => r.name }, { key: 'size', header: 'Size', align: 'end' }]}
      />
    ),
    code: (v) => `<Table caption="Travel documents" columns={columns} rows={rows} rowKey={(r) => r.id}${attrs(v, tableSpec)} />`,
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
    render: (v) => <Button {...(v as object)}>Create issue</Button>,
    code: (v) => `<Button${attrs(v, button)}>Create issue</Button>`,
  },
  input: {
    controls: { ...input, error: false, description: false },
    render: (v) => <Input label="Work email" size={v.size as 'md'} optional={Boolean(v.optional)} disabled={Boolean(v.disabled)} readOnly={Boolean(v.readOnly)} error={v.error ? 'Enter your email.' : undefined} description={v.description ? 'We send receipts here.' : undefined} />,
    code: (v) => `<Input label="Work email"${attrs(v, input)}${v.description ? ' description="We send receipts here."' : ''}${v.error ? ' error="Enter your email."' : ''} />`,
  },
  checkbox: {
    controls: checkbox,
    render: (v) => <Checkbox label="Flexible ticket · $48" description="Change dates once without a fee." {...(v as object)} />,
    code: (v) => `<Checkbox label="Flexible ticket · $48"${attrs(v, checkbox)} />`,
  },
  switch: {
    controls: toggle,
    render: (v) => (
      <div className="stack">
        <Switch label="Gate and time changes" size={v.size as 'md'} side={v.side as 'start'} disabled={Boolean(v.disabled)} loading={Boolean(v.loading)} description={v.description ? 'Push and text, any hour.' : undefined} defaultChecked />
      </div>
    ),
    code: (v) => `<Switch label="Gate and time changes"${attrs(v, { size: toggle.size, side: toggle.side, loading: false, disabled: false })}${v.description ? ' description="Push and text, any hour."' : ''} />`,
  },
  select: {
    controls: { ...select, error: false },
    render: (v) => <Select label="Status" options={options} disabled={Boolean(v.disabled)} error={v.error ? 'Choose a status.' : undefined} />,
    code: (v) => `const options = [{ value: 'progress', label: 'In progress' }, { value: 'review', label: 'In review' }, { value: 'done', label: 'Done' }];\n\n<Select label="Status" options={options}${attrs(v, select)}${v.error ? ' error="Choose a status."' : ''} />`,
  },
  dialog: {
    controls: { description: true, footer: true },
    render: (v) => (
      <Dialog
        trigger={<Button variant="secondary">Open dialog</Button>}
        title="Archive MOB-365?"
        description={v.description ? 'You can restore it later.' : undefined}
        footer={v.footer ? <DialogClose render={<Button />}>Archive</DialogClose> : undefined}
      />
    ),
    code: (v) => `<Dialog\n  trigger={<Button variant="secondary">Open dialog</Button>}\n  title="Archive MOB-365?"${v.description ? '\n  description="You can restore it later."' : ''}${v.footer ? '\n  footer={<DialogClose render={<Button />}>Archive</DialogClose>}' : ''}\n/>`,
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
    render: (v) => <Card variant={v.variant as 'outlined'} selected={Boolean(v.selected)}><CardTitle as="h2">Flex · $742</CardTitle><CardDescription>Direct, 11 h 05 m, one free change.</CardDescription></Card>,
    code: (v) => `<Card${attrs(v, card)}>\n  <CardTitle>Flex · $742</CardTitle>\n  <CardDescription>Direct, 11 h 05 m.</CardDescription>\n</Card>`,
  },
  'button-group': {
    controls: group,
    render: (v) => <ButtonGroup label="Pages"><Button variant={v.variant as 'secondary'} size={v.size as 'md'} iconOnly aria-label="Previous page" iconStart={<BackIcon />} /><Button variant={v.variant as 'secondary'} size={v.size as 'md'}>Page 2</Button></ButtonGroup>,
    code: (v) => `<ButtonGroup label="Pages">\n  <Button${attrs(v, group)}>Previous</Button>\n  <Button${attrs(v, group)}>Next</Button>\n</ButtonGroup>`,
  },
  kbd: {
    controls: kbd,
    render: (v) => <Kbd keys={v.command ? ['⌘', 'K'] : ['Esc']} />,
    code: (v) => (v.command ? "<Kbd keys={['⌘', 'K']} />" : '<Kbd>Esc</Kbd>'),
  },
  spinner: {
    controls: spinner,
    render: (v) => <Spinner size={v.size as 'sm'} label="Loading" />,
    code: (v) => `<Spinner label="Loading"${attrs(v, spinner)} />`,
  },
  'otp-input': {
    controls: otp,
    render: (v) => <OTPInput label="Verification code" size={v.size as 'md'} mask={Boolean(v.mask)} disabled={Boolean(v.disabled)} error={v.error ? 'That code did not match.' : undefined} />,
    code: (v) => `<OTPInput label="Verification code"${v.size === 'sm' ? ' size="sm"' : ''}${v.mask ? ' mask' : ''}${v.disabled ? ' disabled' : ''}${v.error ? ' error="That code did not match."' : ''} />`,
  },
  command: {
    controls: command,
    render: (v) => <CommandDemo v={v} />,
    code: (v) => `<Command title="Command menu" groups={groups} open={open} onOpenChange={setOpen}${attrs(v, command)} />`,
  },
  'code-block': {
    controls: codeBlock,
    render: (v) => <CodeBlock title="install.sh" code={'npm install agentic-design\nnpm run dev'} lineNumbers={Boolean(v.lineNumbers)} />,
    code: (v) => `<CodeBlock title="install.sh" code={code}${attrs(v, codeBlock)} />`,
  },
  tree: {
    controls: tree,
    render: (v) => <Tree key={String(v.checkable)} label="Files" items={treeItems} defaultExpanded={['g']} checkable={Boolean(v.checkable)} />,
    code: (v) => `<Tree label="Files" items={items}${attrs(v, tree)} />`,
  },
  chart: {
    controls: chart,
    render: (v) => <Chart title="Visits" series={chartSeries} data={chartData} type={v.type as 'bars'} legend={Boolean(v.legend)} loading={Boolean(v.loading)} height={180} />,
    code: (v) => `<Chart title="Visits" series={series} data={data}${v.type === 'bars' ? '' : ' type="lines"'}${v.legend ? '' : ' legend={false}'}${v.loading ? ' loading' : ''} />`,
  },
  'image-view': {
    controls: imageView,
    render: (v) => <div className="col"><ImageView src={preview} alt="Hills" framed={Boolean(v.framed)} zoom={Boolean(v.zoom)} fit={v.fit as 'cover'} /></div>,
    code: (v) => `<ImageView src={src} alt="Hills"${attrs(v, imageView)} />`,
  },
  'middle-truncate': {
    controls: truncate,
    render: (v) => <div className="clip"><MiddleTruncate text="onboarding-screens-exploration-round-two.fig" tail={Number(v.tail)} /></div>,
    code: (v) => `<MiddleTruncate text={name}${v.tail === '8' ? '' : ` tail={${v.tail}}`} />`,
  },
  collapsible: {
    controls: collapsible,
    render: (v) => <div className="col"><Collapsible label="Advanced options" variant={v.variant as 'card'} disabled={Boolean(v.disabled)}>Custom domain and redirects.</Collapsible></div>,
    code: (v) => `<Collapsible label="Advanced options"${attrs(v, collapsible)}>…</Collapsible>`,
  },
  'date-range-picker': {
    controls: range,
    render: (v) => <div className="col"><DateRangePicker label="Period" disabled={Boolean(v.disabled)} /></div>,
    code: (v) => `<DateRangePicker label="Period"${attrs(v, range)} />`,
  },
  'color-picker': {
    controls: color,
    render: (v) => <div className="col"><ColorPicker label="Accent" defaultValue="#C22570" disabled={Boolean(v.disabled)} /></div>,
    code: (v) => `<ColorPicker label="Accent" defaultValue="#C22570"${attrs(v, color)} />`,
  },
  'scroll-area': {
    controls: scroll,
    render: (v) => <div className="col narrow"><ScrollArea label="Recent releases" maxHeight="8rem" fade={Boolean(v.fade)}><ul className="rows">{[9, 8, 7, 6, 5, 4, 3].map((n) => <li key={n}>v2.{n}.0</li>)}</ul></ScrollArea></div>,
    code: (v) => `<ScrollArea label="Releases" maxHeight="8rem"${attrs(v, scroll)}>…</ScrollArea>`,
  },
  divider: {
    controls: divider,
    render: (v) => <div className="col"><Divider label="or" variant={v.variant as 'solid'} align={v.align as 'center'} /></div>,
    code: (v) => `<Divider label="or"${attrs(v, divider)} />`,
  },
  link: {
    controls: link,
    render: (v) => <Link href="#playground" variant={v.variant as 'inline'} external={Boolean(v.external)}>Read the guide</Link>,
    code: (v) => `<Link href="/guide"${attrs(v, link)}>Read the guide</Link>`,
  },
  steps: {
    controls: steps,
    render: (v) => <Steps items={stepItems} current={1} variant={v.variant as 'timeline'} orientation={v.orientation as 'vertical'} />,
    code: (v) => `<Steps items={items} current={1}${attrs(v, steps)} />`,
  },
  badge: {
    controls: badge,
    render: (v) => <Badge {...(v as object)}>In review</Badge>,
    code: (v) => `<Badge${attrs(v, badge)}>In review</Badge>`,
  },
  avatar: {
    controls: avatar,
    render: (v) => <Avatar name="Priya Raman" size={v.size as 'md'} shape={v.shape as 'circle'} status={v.status === 'none' ? undefined : (v.status as 'online')} />,
    code: (v) => `<Avatar name="Priya Raman"${attrs(v, avatar)} />`,
  },
  tooltip: {
    controls: tooltip,
    render: (v) => <Tooltip content="Search" side={v.side as 'top'} shortcut={v.shortcut ? ['⌘', 'K'] : undefined}><Button variant="secondary">Hover or focus me</Button></Tooltip>,
    code: (v) => `<Tooltip content="Search"${v.side === 'top' ? '' : ` side="${v.side}"`}${v.shortcut ? " shortcut={['⌘', 'K']}" : ''}>\n  <Button variant="secondary">Search</Button>\n</Tooltip>`,
  },
  popover: {
    controls: popover,
    render: (v) => <Popover side={v.side as 'top'} align={v.align as 'start'} trigger={<Button variant="secondary">Open popover</Button>} title="Share itinerary" description="Anyone with the link can view." />,
    code: (v) => `<Popover${attrs(v, popover)}\n  trigger={<Button variant="secondary">Open popover</Button>}\n  title="Share itinerary"\n  description="Anyone with the link can view."\n/>`,
  },
  accordion: {
    controls: accordion,
    render: (v) => <Accordion key={String(v.multiple)} headingLevel="h2" {...(v as object)} items={faqs} />,
    code: (v) => `<Accordion${attrs(v, accordion)} items={items} />`,
  },
  'radio-group': {
    controls: radio,
    render: (v) => <div className="narrow"><RadioGroup variant={v.variant as 'card'} orientation={v.orientation as 'vertical'} label="Fare" options={radios} defaultValue="flex" disabled={Boolean(v.disabled)} error={v.error ? 'Choose a fare.' : undefined} /></div>,
    code: (v) => `<RadioGroup label="Fare" options={fares}${attrs(v, { variant: radio.variant, orientation: radio.orientation, disabled: false })}${v.error ? ' error="Choose a fare."' : ''} />`,
  },
  'segmented-control': {
    controls: segmented,
    render: (v) => <SegmentedControl aria-label="View" size={v.size as 'md'} options={views} />,
    code: (v) => `<SegmentedControl aria-label="View" options={options}${attrs(v, segmented)} />`,
  },
  slider: {
    controls: slider,
    render: (v) => <Slider label="Longest layover (hours)" defaultValue={4} max={12} showValue={Boolean(v.showValue)} disabled={Boolean(v.disabled)} />,
    code: (v) => `<Slider label="Longest layover (hours)" defaultValue={4} max={12}${v.showValue ? '' : ' showValue={false}'}${v.disabled ? ' disabled' : ''} />`,
  },
  textarea: {
    controls: textarea,
    render: (v) => <Textarea label="Trip review" disabled={Boolean(v.disabled)} error={v.error ? 'Write at least one sentence.' : undefined} />,
    code: (v) => `<Textarea label="Trip review"${v.disabled ? ' disabled' : ''}${v.error ? ' error="Write at least one sentence."' : ''} />`,
  },
  alert: {
    controls: alert,
    render: (v) => <Alert variant={v.variant as 'info'} title="Passport expires within 6 months">Some countries will refuse entry.</Alert>,
    code: (v) => `<Alert${attrs(v, alert)} title="Passport expires within 6 months">\n  Some countries will refuse entry.\n</Alert>`,
  },
  toast: {
    controls: toast,
    render: (v) => <ToastDemo v={v} />,
    code: (v) => `const { toast } = useToast();\n\ntoast({ title: 'Itinerary shared'${v.variant === 'default' ? '' : `, variant: '${v.variant}'`} });`,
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
