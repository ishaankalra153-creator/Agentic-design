import { Badge, Breadcrumb } from '../../../src';

export default function Example() {
  return (
    <div className="app">
      <div className="app-head"><Breadcrumb maxItems={3} onNavigate={() => {}} items={[
        { label: 'Wayfare Labs', href: '#w' }, { label: 'Mobile app', href: '#m' }, { label: 'Sprint 14', href: '#s' }, { label: 'Receipts', href: '#r' }, { label: 'MOB-412' },
      ]} /><Badge dot variant="primary">In progress</Badge></div>
      <div className="app-body"><span className="app-title">Offline receipts fail to open</span></div>
    </div>
  );
}
