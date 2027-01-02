import { useState } from 'react';
import { Button, Textarea } from '../../../src';
import { LinkIcon } from '../../../src/utils/icons';

export default function Example() {
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);
  return (
    <div className="app" data-width="md">
      <div className="app-body">
        <Textarea
          label="Reply to Marcus"
          placeholder="Write a reply"
          rows={2}
          autoResize
          maxLength={280}
          showCount
          value={text}
          onChange={(e) => { setText(e.target.value); setSent(false); }}
          description={sent ? 'Reply sent.' : undefined}
          toolbar={<>
            <Button variant="ghost" size="sm" iconOnly iconStart={<LinkIcon />} aria-label="Add link" />
            <Button size="sm" disabled={!text.trim()} shortcut={['⌘', '↵']} onClick={() => { setText(''); setSent(true); }}>Send</Button>
          </>}
        />
      </div>
    </div>
  );
}
