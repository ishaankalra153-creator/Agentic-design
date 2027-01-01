import { BottomSheet, BottomSheetClose, Button, Input } from '../../../src';

export default function Example() {
  return (
    <div className="row">
      {(['ios', 'android'] as const).map((os) => (
        <BottomSheet
          key={os}
          platform={os}
          title="New list"
          trigger={<Button variant="secondary">{os} sheet</Button>}
          action={<BottomSheetClose render={<Button size="sm" />}>Done</BottomSheetClose>}
        >
          <Input label="Name" />
        </BottomSheet>
      ))}
    </div>
  );
}
