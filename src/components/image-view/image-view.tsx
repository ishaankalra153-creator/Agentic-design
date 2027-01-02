import { Dialog } from '@base-ui/react/dialog';
import { useCallback, useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CloseIcon, ExpandIcon } from '../../utils/icons';
import './image-view.css';

export type ImageViewProps = {
  src: string;
  /** What the picture shows. Pass "" only if it is decoration. */
  alt: string;
  caption?: ReactNode;
  /** Width divided by height, such as 16 / 9. Reserves the space before the file loads. */
  ratio?: number;
  fit?: 'cover' | 'contain';
  /** Sets the picture in a tinted mat. */
  framed?: boolean;
  /** Opens a full-screen view on click. */
  zoom?: boolean;
  className?: string;
};

export function ImageView({ src, alt, caption, ratio = 16 / 9, fit = 'cover', framed, zoom, className }: ImageViewProps) {
  const [loaded, setLoaded] = useState<{ src: string; ok: boolean } | null>(null);
  const state = loaded?.src !== src ? 'loading' : loaded.ok ? 'loaded' : 'error';
  // A cached file can finish before React attaches onLoad.
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setLoaded({ src, ok: img.naturalWidth > 0 });
  }, [src]);

  const picture = (
    <span className="ds-image-box ds-text-caption" style={{ aspectRatio: ratio } as CSSProperties} data-state={state}>
      {state === 'error' ? (
        <span className="ds-image-error" role={alt ? 'img' : undefined} aria-label={alt || undefined}>Image unavailable</span>
      ) : (
        <img ref={ref} src={src} alt={alt} style={{ objectFit: fit }} onLoad={() => setLoaded({ src, ok: true })} onError={() => setLoaded({ src, ok: false })} />
      )}
    </span>
  );

  return (
    <figure className={cx('ds-image', className)} data-framed={framed ? '' : undefined}>
      {zoom && state !== 'error' ? (
        <Dialog.Root>
          <Dialog.Trigger className="ds-image-trigger ds-focusable" aria-label={alt ? `Enlarge: ${alt}` : 'Enlarge image'}>
            {picture}
            <span className="ds-image-hint" aria-hidden="true"><ExpandIcon /></span>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="ds-image-backdrop" />
            <Dialog.Popup className="ds-image-full ds-text-body">
              <Dialog.Title className="ds-image-full-title">{alt || 'Image'}</Dialog.Title>
              <img src={src} alt={alt} />
              <Dialog.Close className="ds-image-close ds-focusable" aria-label="Close"><CloseIcon /></Dialog.Close>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      ) : picture}
      {caption && <figcaption className="ds-image-caption ds-text-caption">{caption}</figcaption>}
    </figure>
  );
}
