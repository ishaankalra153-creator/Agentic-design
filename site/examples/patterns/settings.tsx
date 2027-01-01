import { Card, CardDescription, CardTitle, SegmentedControl, Slider, Switch } from '../../../src';

export default function Settings() {
  return (
    <Card>
      <CardTitle>Playback</CardTitle>
      <CardDescription>Applied as you change them.</CardDescription>
      <div className="settings">
        <Switch side="end" label="Autoplay" description="Start the next item automatically." defaultChecked />
        <Switch side="end" label="Captions" />
        <div className="settings-row">
          <span>Quality</span>
          <SegmentedControl aria-label="Quality" size="sm" defaultValue="auto" options={[{ value: 'auto', label: 'Auto' }, { value: 'high', label: 'High' }]} />
        </div>
        <Slider label="Volume" defaultValue={60} />
      </div>
    </Card>
  );
}
