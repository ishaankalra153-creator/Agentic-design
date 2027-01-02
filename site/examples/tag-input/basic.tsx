import { TagInput } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body">
      <TagInput label="Invite by email" placeholder="name@company.com" description="Press Enter or comma to add." defaultValue={['priya@wayfare.app']} validate={(t) => (/^\S+@\S+\.\S+$/.test(t) ? undefined : 'Enter a complete email address.')} />
    </div></div>
  );
}
