import { Badge, Button, ImageGallery, ImageView } from '../../../src';
import { scenes } from '../_scenes';

export default function Example() {
  return (
    <div className="app" data-width="md" data-bare>
      <div className="col">
        <ImageView src={scenes.hills} alt="Cover: green hills" ratio={3} overlay={<Badge appearance="surface">Cover</Badge>} actions={<Button variant="secondary" size="sm">Change cover</Button>} />
        <ImageGallery label="Uploaded files" images={[{ src: scenes.harbour, alt: 'Harbour' }, { src: scenes.room, alt: 'Room' }, { src: scenes.bedroom, alt: 'Bedroom' }]} />
        <ImageView src="data:image/png;base64,broken" alt="Route map" ratio={4} />
      </div>
    </div>
  );
}
