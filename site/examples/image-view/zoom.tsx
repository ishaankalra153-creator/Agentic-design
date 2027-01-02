import { ImageView } from '../../../src';

// A drawing in the example itself, so it needs no file.
const art = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="#f7dbe6"/><circle cx="470" cy="110" r="56" fill="#c22570"/><path d="M0 360L190 150l120 130 80-80 250 160z" fill="#5d4b98"/></svg>')}`;

export default function Example() {
  return (
    <div className="col">
      <ImageView src={art} alt="Sunset over two hills" caption="Click to enlarge" framed zoom />
      <ImageView src="data:image/png;base64,broken" alt="Route map" ratio={3} />
    </div>
  );
}
