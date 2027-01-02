import { useEffect, useRef, useState } from 'react';
import { Button, SegmentedControl } from '../src';

const frames = { desktop: { width: 1200, height: 760 }, phone: { width: 390, height: 760 } };
type Device = keyof typeof frames;
type View = Device | 'both';
const GAP = 24;

function Frame({ slug, device, scale }: { slug: string; device: Device; scale: number }) {
  const { width, height } = frames[device];
  return (
    <figure className="screen-frame" data-device={device}>
      <div style={{ width: width * scale, height: height * scale }}>
        <iframe title={`${slug}, ${device}`} src={`/preview/${slug}`} style={{ width, height, transform: `scale(${scale})` }} />
      </div>
      <figcaption>{device === 'desktop' ? 'Desktop, 1200px' : 'Phone, 390px'}</figcaption>
    </figure>
  );
}

/** A pattern running at real viewport sizes, scaled to fit the page. */
export function Screen({ slug, device: initial }: { slug: string; device: View }) {
  const [view, setView] = useState<View>(() => (window.innerWidth < 640 && initial !== 'phone' ? 'phone' : initial));
  const [run, setRun] = useState(0);
  const [space, setSpace] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace(entry!.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  // Side by side, both frames share one scale so their heights line up.
  const scale = view === 'both' ? (space - GAP) / (frames.desktop.width + frames.phone.width) : Math.min(1, space / frames[view].width);
  return (
    <div className="screen">
      <div className="screen-bar">
        {initial === 'phone'
          ? <span>Phone</span>
          : <SegmentedControl size="sm" aria-label="Layout" value={view} onValueChange={(v) => setView(v as View)} options={[{ value: 'both', label: 'Both' }, { value: 'desktop', label: 'Desktop' }, { value: 'phone', label: 'Phone' }]} />}
        <span className="screen-tools">
          <Button variant="ghost" size="sm" onClick={() => setRun(run + 1)}>Reset</Button>
          <Button variant="secondary" size="sm" nativeButton={false} render={<a href={`/preview/${slug}`} target="_blank" rel="noreferrer" />}>Open full screen</Button>
        </span>
      </div>
      <div className="screen-stage" ref={box}>
        {space > 0 && (
          <div className="screen-row" key={`${run}-${view}`} style={{ gap: GAP }}>
            {view !== 'phone' && <Frame slug={slug} device="desktop" scale={scale} />}
            {view !== 'desktop' && <Frame slug={slug} device="phone" scale={scale} />}
          </div>
        )}
      </div>
    </div>
  );
}
