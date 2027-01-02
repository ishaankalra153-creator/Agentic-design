import { Badge, ScrollArea } from '../../../src';

const tags = ['Accessibility', 'Analytics', 'Billing', 'Design systems', 'Documentation', 'Integrations', 'Localisation', 'Performance', 'Security'];

export default function Example() {
  return (
    <div className="col narrow">
      <ScrollArea label="Topics" orientation="horizontal" fade>
        <div className="strip">{tags.map((t) => <Badge key={t} appearance="outline">{t}</Badge>)}</div>
      </ScrollArea>
    </div>
  );
}
