import { Badge, Button, ImageView } from '../../../src';
import { DownloadIcon, HeartIcon } from '../../../src/utils/icons';
import { scenes } from '../_scenes';

export default function Example() {
  return (
    <div className="app" data-width="md" data-bare>
      <ImageView src={scenes.harbour} alt="Harbour houses at dusk with a sailing boat" caption="Alfama waterfront. Select to enlarge." zoom
        overlay={<Badge appearance="surface">Guest favourite</Badge>}
        actions={<><Button variant="secondary" size="sm" round iconOnly iconStart={<HeartIcon />} aria-label="Save photo" /><Button variant="secondary" size="sm" round iconOnly iconStart={<DownloadIcon />} aria-label="Download photo" /></>} />
    </div>
  );
}
