import { useState } from 'react';
import { ListGroup, ListRow } from '../../../src';

const start = ['Design review', 'Invoice from Acme', 'Weekly report'];

export default function Example() {
  const [mail, setMail] = useState(start);
  const remove = (subject: string) => setMail((all) => all.filter((s) => s !== subject));
  return (
    <div className="phone">
      <ListGroup header="Inbox">
        {mail.map((subject) => (
          <ListRow
            key={subject}
            title={subject}
            subtitle="Swipe left, or use the actions button"
            actions={[
              { label: 'Archive', onSelect: () => remove(subject) },
              { label: 'Delete', destructive: true, onSelect: () => remove(subject) },
            ]}
          />
        ))}
      </ListGroup>
    </div>
  );
}
