import { Button, Dialog, DialogClose } from '../../../src';

export default function Sizes() {
  return (
    <div className="row">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Dialog
          key={size}
          size={size}
          title={`Size ${size}`}
          description="On a phone every size is a full-width sheet."
          trigger={<Button variant="secondary">Open {size}</Button>}
          footer={<DialogClose render={<Button />}>Done</DialogClose>}
        />
      ))}
    </div>
  );
}
