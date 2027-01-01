import { Badge } from '../../../src';
import { CheckIcon } from '../../../src/utils/icons';

const tones = ['neutral', 'primary', 'success', 'warning', 'destructive'] as const;

export default function Example() {
  return (
    <div className="col">
      {(['subtle', 'outline', 'solid'] as const).map((appearance) => (
        <div className="cluster" key={appearance}>
          {tones.map((tone) => <Badge key={tone} variant={tone} appearance={appearance}>{tone}</Badge>)}
        </div>
      ))}
      <div className="cluster">
        <Badge dot variant="success">Live</Badge>
        <Badge icon={<CheckIcon />} variant="success">Verified</Badge>
        <Badge size="sm">Small</Badge>
        <Badge size="sm" variant="primary">12</Badge>
      </div>
    </div>
  );
}
