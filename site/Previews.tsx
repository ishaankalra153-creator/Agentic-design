import type { ReactNode } from 'react';
import {
  Accordion, Alert, Avatar, Badge, Breadcrumb, Button, Checkbox, Combobox, EmptyState, Input, NumberField, Pagination, Progress, RadioGroup,
  SegmentedControl, Skeleton, Slider, Switch, Textarea, ToggleGroup,
  Fab,
} from '../src';
import { PlusIcon } from '../src/utils/icons';

const noop = () => {};

/** Small, inert renderings for the component index. */
export const previews: Record<string, ReactNode> = {
  accordion: <Accordion defaultValue={['a']} items={[{ value: 'a', title: 'Billing', content: 'Monthly.' }, { value: 'b', title: 'Limits', content: '' }]} />,
  alert: <Alert variant="success" title="Domain verified" />,
  avatar: <div className="row"><Avatar name="Asha Rao" size="sm" /><Avatar name="Dev Mehta" /><Avatar name="Mia Chen" size="lg" /></div>,
  badge: <div className="row"><Badge variant="success" dot>Live</Badge><Badge variant="primary">Review</Badge><Badge>Draft</Badge></div>,
  button: <div className="row"><Button>Publish</Button><Button variant="secondary">Preview</Button></div>,
  card: <div className="mini mini-card"><strong>Team plan</strong><span>Shared libraries.</span></div>,
  checkbox: <div className="mini"><Checkbox label="Email me" checked onCheckedChange={noop} /><Checkbox label="Text me" /></div>,
  dialog: <div className="mini mini-panel"><strong>Archive project?</strong><span>You can restore it later.</span><div className="mini-foot"><Button size="sm">Archive</Button></div></div>,
  input: <Input label="Email" placeholder="you@company.com" />,
  menu: <div className="mini mini-panel mini-menu"><span data-on>Rename</span><span>Duplicate</span><span className="mini-danger">Delete</span></div>,
  popover: <div className="mini mini-panel"><strong>Share project</strong><span>Anyone with the link can view.</span></div>,
  'radio-group': <RadioGroup label="Plan" defaultValue="team" options={[{ value: 'solo', label: 'Solo' }, { value: 'team', label: 'Team' }]} />,
  'segmented-control': <SegmentedControl aria-label="View" options={[{ value: 'list', label: 'List' }, { value: 'board', label: 'Board' }]} />,
  select: <div className="mini mini-field"><span>Region</span><span>India ▾</span></div>,
  slider: <Slider label="Volume" defaultValue={60} />,
  switch: <div className="mini"><Switch label="Autosave" defaultChecked /><Switch label="Compact" /></div>,
  tabs: <div className="mini mini-tabs"><span data-on>Overview</span><span>Activity</span><span>Settings</span></div>,
  textarea: <Textarea label="Feedback" rows={2} placeholder="Tell us more" />,
  toast: <div className="mini mini-panel"><strong>Changes saved</strong><span>Just now</span></div>,
  tooltip: <div className="mini mini-tip">Search <kbd>⌘</kbd><kbd>K</kbd></div>,
  breadcrumb: <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Docs', href: '#' }, { label: 'Icons' }]} />,
  combobox: <Combobox label="City" options={[{ value: 'a', label: 'Delhi' }]} placeholder="Search" />,
  drawer: <div className="mini mini-drawer"><strong>Edit profile</strong><span /><span /><span /></div>,
  'empty-state': <EmptyState size="sm" title="No projects yet" />,
  'number-field': <NumberField label="Seats" defaultValue={5} />,
  pagination: <Pagination size="sm" page={1} pageCount={3} onPageChange={noop} />,
  progress: <Progress label="Uploading" value={64} />,
  skeleton: <div className="mini mini-skeleton"><Skeleton lines={3} /></div>,
  table: <div className="mini mini-card mini-table"><span><b>Name</b><b>Tasks</b></span><span><i>Asha</i><i>12</i></span><span><i>Dev</i><i>7</i></span></div>,
  'toggle-group': <ToggleGroup aria-label="Style" multiple defaultValue={['b']} options={[{ value: 'b', label: 'Bold' }, { value: 'i', label: 'Italic' }]} />,
  'top-bar': <div className="mini mini-card mini-bar"><b>‹</b><strong>Messages</strong><i>Edit</i></div>,
  'tab-bar': <div className="mini mini-card mini-bar"><strong>Home</strong><i>Search</i><i>Profile</i></div>,
  'bottom-sheet': <div className="mini mini-sheet"><em /><strong>New list</strong><span /><span /></div>,
  'action-sheet': <div className="mini mini-actions"><b>Share</b><b>Duplicate</b><b data-danger>Delete</b></div>,
  'alert-dialog': <div className="mini mini-actions"><strong>Delete draft?</strong><b>Cancel</b><b data-danger>Delete</b></div>,
  fab: <Fab icon={<PlusIcon />} label="Compose" extended />,
};
