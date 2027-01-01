import { useEffect, useRef, useState } from 'react';
import { Button, SegmentedControl } from '../src';

const frames = { desktop: { width: 1200, height: 760 }, phone: { width: 390, height: 760 } };
type Device = keyof typeof frames;

/** A pattern running at a real viewport size, scaled to fit the page. */
export function Screen({ slug, device: initial }: { slug: string; device: Device }) {
  // A desktop screen shrunk onto a phone is unreadable, so narrow windows start on the phone layout.
  const [device, setDevice] = useState<Device>(() => (window.innerWidth < 640 ? 'phone' : initial));
  const [run, setRun] = useState(0);
  const [space, setSpace] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setSpace(entry!.contentRect.width));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  const { width, height } = frames[device];
  const scale = space ? Math.min(1, space / width) : 1;
  return (
    <div className="screen">
      <div className="screen-bar">
        {initial === 'desktop'
          ? <SegmentedControl size="sm" aria-label="Screen size" value={device} onValueChange={(v) => setDevice(v as Device)} options={[{ value: 'desktop', label: 'Desktop' }, { value: 'phone', label: 'Phone' }]} />
          : <span>Phone, 390px</span>}
        <span className="screen-tools">
          <Button variant="ghost" size="sm" onClick={() => setRun(run + 1)}>Reset</Button>
          <Button variant="secondary" size="sm" nativeButton={false} render={<a href={`/preview/${slug}`} target="_blank" rel="noreferrer" />}>Open full screen</Button>
        </span>
      </div>
      <div className="screen-stage" ref={box}>
        <div style={{ width: width * scale, height: height * scale, marginInline: 'auto' }}>
          <iframe key={`${run}-${device}`} title={`${slug} preview`} src={`/preview/${slug}`} style={{ width, height, transform: `scale(${scale})` }} />
        </div>
      </div>
    </div>
  );
}
