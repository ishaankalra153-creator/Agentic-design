import { useEffect, useRef, useState } from 'react';
import { Button, SegmentedControl } from '../src';

const frames = { desktop: { width: 1200, height: 760 }, phone: { width: 390, height: 760 } };
type Device = keyof typeof frames;
type View = Device | 'both';
const GAP = 24;

function Frame({ slug, device, scale, hidden }: { slug: string; device: Device; scale: number; hidden: boolean }) {
  const { width, height } = frames[device];
  return (
    <figure className="screen-frame" data-device={device} hidden={hidden}>
      <div style={{ width: width * scale, height: height * scale }}>
        <iframe title={`${slug}, ${device}`} src={`/preview/${slug}`} style={{ width, height, transform: `scale(${scale})` }} />
      </div>
      <figcaption>{device === 'desktop' ? 'Desktop, 1200px' : 'Phone, 390px'}</figcaption>
    </figure>
  );
}

/** A pattern running at real viewport sizes, scaled to fit the page. */
export function Screen({ slug, device: initial }: { slug: string; device: View }) {
  const [view, setView] = useState<View>(() => (initial === 'phone' || window.innerWidth < 640 ? 'phone' : 'desktop'));
  // Frames mount the first time they are shown and then stay, so switching never reloads or loses work.
  const [seen, setSeen] = useState<View[]>([view]);
  const [run, setRun] = useState(0);
  const [space, setSpace] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace(entry!.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  // The stage keeps one height for every layout, so the page below never jumps.
  const height = Math.max(520, Math.min(640, space * 0.85));
  const pair = (space - GAP) / (frames.desktop.width + frames.phone.width);
  const scale = { desktop: view === 'both' ? pair : Math.min(1, space / frames.desktop.width), phone: view === 'both' ? pair : Math.min(1, space / frames.phone.width, height / frames.phone.height) };
  const shows = (device: Device) => view === device || view === 'both';
  const mounted = (device: Device) => seen.includes(device) || seen.includes('both');
  return (
    <div className="screen">
      <div className="screen-bar">
        {initial === 'phone'
          ? <span>Phone</span>
          : <SegmentedControl size="sm" aria-label="Layout" value={view} onValueChange={(v) => { setView(v as View); setSeen((all) => [...all, v as View]); }} options={[{ value: 'desktop', label: 'Desktop' }, { value: 'phone', label: 'Phone' }, { value: 'both', label: 'Both' }]} />}
        <span className="screen-tools">
          <Button variant="ghost" size="sm" onClick={() => { try { sessionStorage.removeItem('wayfare'); } catch { /* storage unavailable */ } setSeen([view]); setRun(run + 1); }}>Reset</Button>
          <Button variant="secondary" size="sm" nativeButton={false} render={<a href={`/preview/${slug}`} target="_blank" rel="noreferrer" />}>Open full screen</Button>
        </span>
      </div>
      <div className="screen-stage" ref={box}>
        {space > 0 && (
          <div className="screen-row" key={run} style={{ gap: GAP, height: height + 24 }}>
            {(['desktop', 'phone'] as const).map((device) => mounted(device) && <Frame key={device} slug={slug} device={device} scale={scale[device]} hidden={!shows(device)} />)}
          </div>
        )}
      </div>
    </div>
  );
}
