import { FileUpload } from '../../../src';

export default function Example() {
  return (
    <div className="app" data-width="md"><div className="app-body">
      <FileUpload label="Add receipts" description="PDF or image, up to 5 MB each" accept="image/*,.pdf" multiple maxSize={5 * 1024 * 1024} />
    </div></div>
  );
}
