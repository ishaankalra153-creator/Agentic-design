import { ScrollArea } from '../../../src';

const releases = Array.from({ length: 20 }, (_, i) => `v2.${20 - i}.0`);

export default function Example() {
  return (
    <div className="col narrow">
      <ScrollArea label="Releases" maxHeight="12rem" fade>
        <ul className="rows">{releases.map((r) => <li key={r}>{r}</li>)}</ul>
      </ScrollArea>
    </div>
  );
}
