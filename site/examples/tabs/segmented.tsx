import { Tabs } from '../../../src';

const Rows = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 4.5h10M3 8h10M3 11.5h10" /></svg>
);
const Board = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M4 3v10M8 3v7M12 3v9" /></svg>
);

export default function Segmented() {
  return (
    <Tabs
      variant="segmented"
      aria-label="View"
      items={[
        { value: 'list', label: 'List', icon: <Rows />, content: 'Twelve tasks, newest first.' },
        { value: 'board', label: 'Board', icon: <Board />, content: 'Three columns: to do, doing and done.' },
      ]}
    />
  );
}
