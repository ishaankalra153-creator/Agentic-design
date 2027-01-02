import { ImageGallery } from '../../../src';
import { scenes } from '../_scenes';

const photos = [
  { src: scenes.room, alt: 'Living room' },
  { src: scenes.kitchen, alt: 'Kitchen' },
  { src: scenes.bedroom, alt: 'Bedroom' },
  { src: scenes.terrace, alt: 'Terrace' },
];

export default function Example() {
  return (
    <div className="app" data-width="md" data-bare>
      <ImageGallery layout="strip" label="Rooms" images={photos} />
    </div>
  );
}
