import { Button, EmptyState } from '../../../src';

const Folder = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M2 4h4l1.5 1.5H14V12H2z" /></svg>
);

export default function Example() {
  return (
    <EmptyState
      icon={<Folder />}
      title="No projects yet"
      description="Create a project to start tracking work."
      actions={
        <>
          <Button>New project</Button>
          <Button variant="ghost">Import</Button>
        </>
      }
    />
  );
}
