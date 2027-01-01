import { Avatar } from '../../../src';

export default function Example() {
  return (
    <div className="col">
      <div className="cluster">{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Avatar key={size} name="Priya Raman" size={size} />)}</div>
      <div className="cluster">{(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => <Avatar key={size} name="Wayfare Labs" shape="square" size={size} />)}</div>
    </div>
  );
}
