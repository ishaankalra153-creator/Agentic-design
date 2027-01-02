import { ImageGallery } from '../../../src';
import { scenes } from '../_scenes';

const photos = [
  { src: scenes.terrace, alt: 'Terrace overlooking rooftops at sunset', caption: 'Roof terrace' },
  { src: scenes.room, alt: 'Living room with a blue sofa', caption: 'Living room' },
  { src: scenes.bedroom, alt: 'Bedroom with a plum headboard', caption: 'Bedroom' },
  { src: scenes.kitchen, alt: 'Green kitchen with a pendant lamp', caption: 'Kitchen' },
  { src: scenes.harbour, alt: 'Harbour five minutes from the flat', caption: 'The harbour' },
  { src: scenes.hills, alt: 'Green hills with a winding path', caption: 'Day trip to Sintra' },
];

export default function Example() {
  return (
    <div className="app" data-width="lg" data-bare>
      <ImageGallery layout="mosaic" label="Photos of the apartment" images={photos} />
    </div>
  );
}
