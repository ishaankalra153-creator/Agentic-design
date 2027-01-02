import { useState } from 'react';
import { Button, ImageView, ListGroup, ListRow, TopBar } from '../../../src';
import { ArchiveIcon, CloseIcon, HeartIcon, ShareIcon, TrashIcon } from '../../../src/utils/icons';
import { scenes } from '../_scenes';

const mail = ['Your boarding pass', 'Receipt from Alfama Rooms', 'Seat change confirmed'];

export default function Example() {
  const [picked, setPicked] = useState([mail[0]!, mail[2]!]);
  const [saved, setSaved] = useState(false);
  const selecting = picked.length > 0;
  return (
    <div className="phones">
      <div className="phone" data-screen>
        <div className="photo-head">
          <TopBar platform="ios" variant="overlay" title="Alfama roof terrace" onBack={() => {}}
            actions={<>
              <Button variant="ghost" size="sm" round iconOnly iconStart={<ShareIcon />} aria-label="Share listing" />
              <Button variant="ghost" size="sm" round iconOnly iconStart={<HeartIcon />} aria-label="Save listing" aria-pressed={saved} onClick={() => setSaved(!saved)} />
            </>} />
          <ImageView src={scenes.terrace} alt="Terrace overlooking rooftops at sunset" ratio={4 / 3} />
        </div>
        <div className="phone-text"><strong>Alfama roof terrace</strong><span>Entire flat · 4 guests · $148 a night</span></div>
      </div>
      <div className="phone" data-screen>
        <div className="status-bar" aria-hidden="true"><span>9:41</span><span className="status-dots" /></div>
        <TopBar platform="android" scrolled={selecting} title={selecting ? `${picked.length} selected` : 'Inbox'}
          leading={selecting ? <Button variant="ghost" size="sm" round iconOnly iconStart={<CloseIcon />} aria-label="Clear selection" onClick={() => setPicked([])} /> : undefined}
          actions={selecting ? <>
            <Button variant="ghost" size="sm" round iconOnly iconStart={<ArchiveIcon />} aria-label="Archive selected" onClick={() => setPicked([])} />
            <Button variant="ghost" size="sm" round iconOnly iconStart={<TrashIcon />} aria-label="Delete selected" onClick={() => setPicked([])} />
          </> : undefined} />
        <div className="phone-scroll">
          <ListGroup platform="android">
            {mail.map((subject) => {
              const on = picked.includes(subject);
              return <ListRow key={subject} title={subject} subtitle={on ? 'Selected' : 'Tap to select'} onPress={() => setPicked(on ? picked.filter((s) => s !== subject) : [...picked, subject])} />;
            })}
          </ListGroup>
        </div>
      </div>
    </div>
  );
}
