import { useState } from 'react';
import { Avatar, Button, Textarea } from '../../../src';

export default function Example() {
  const [text, setText] = useState('');
  return (
    <div className="app">
      <div className="item"><Avatar name="Elena Voss" size="sm" /><span className="item-main"><span className="item-title">Elena Voss</span><span>The receipt screen still fails offline on Android 14.</span></span></div>
      <div className="app-body">
        <Textarea label="Reply" rows={2} value={text} onChange={(e) => setText(e.target.value)} placeholder="Add what you tried" />
        <div className="spread"><span className="muted small">⌘ Enter to send</span><Button size="sm" disabled={!text.trim()}>Comment</Button></div>
      </div>
    </div>
  );
}
