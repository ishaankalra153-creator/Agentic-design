import { Dialog } from '@base-ui/react/dialog';
import { useCallback, useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { BackIcon, ChevronRightIcon, CloseIcon, ExpandIcon } from '../../utils/icons';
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
  /** Labels laid over the top start corner, such as a Badge. Not interactive. */
  overlay?: ReactNode;
  /** Buttons laid over the bottom end corner, such as replace or download. */
  actions?: ReactNode;
  className?: string;
};

export function ImageView({ src, alt, caption, ratio = 16 / 9, fit = 'cover', framed, zoom, overlay, actions, className }: ImageViewProps) {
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
      <div className="ds-image-stage">
      {overlay && <div className="ds-image-overlay">{overlay}</div>}
      {actions && <div className="ds-image-actions">{actions}</div>}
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
      </div>
      {caption && <figcaption className="ds-image-caption ds-text-caption">{caption}</figcaption>}
    </figure>
  );
}

export type ImageGalleryProps = {
  /** Names the set, for example "Photos of the apartment". */
  label: string;
  images: { src: string; alt: string; caption?: ReactNode }[];
  /** `grid` for equals, `mosaic` for one lead picture and four more, `strip` for one large picture with thumbnails. */
  layout?: 'grid' | 'mosaic' | 'strip';
  className?: string;
};

export function ImageGallery({ label, images, layout = 'grid', className }: ImageGalleryProps) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const count = images.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);
  const shown = layout === 'mosaic' ? images.slice(0, 5) : layout === 'strip' ? [images[index]!] : images;
  const more = count - shown.length;
  const view = (i: number) => { setIndex(i); setOpen(true); };
  const current = images[index];
  if (!current) return null;

  return (
    <div className={cx('ds-gallery ds-text-body', className)} data-layout={layout} role="group" aria-label={label}>
      <ul className="ds-gallery-list">
        {shown.map((image, i) => (
          <li key={image.src + i}>
            <button type="button" className="ds-gallery-item ds-focusable" aria-label={layout === 'mosaic' && more > 0 && i === shown.length - 1 ? `+${more} ${more === 1 ? 'photo' : 'photos'}. Enlarge: ${image.alt}` : `Enlarge: ${image.alt}`} onClick={() => view(layout === 'strip' ? index : i)}>
              <img src={image.src} alt="" />
              {layout === 'mosaic' && more > 0 && i === shown.length - 1 && <span className="ds-gallery-more">+{more} {more === 1 ? 'photo' : 'photos'}</span>}
            </button>
          </li>
        ))}
      </ul>
      {layout === 'strip' && (
        <ul className="ds-gallery-thumbs">
          {images.map((image, i) => (
            <li key={image.src + i}>
              <button type="button" className="ds-gallery-thumb ds-focusable" aria-label={`Show: ${image.alt}`} aria-pressed={i === index} onClick={() => setIndex(i)}><img src={image.src} alt="" /></button>
            </li>
          ))}
        </ul>
      )}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="ds-image-backdrop" />
          <Dialog.Popup className="ds-image-full ds-text-body" onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}>
            <Dialog.Title className="ds-image-full-title">{current.caption ?? current.alt}</Dialog.Title>
            <img src={current.src} alt={current.alt} />
            <div className="ds-gallery-nav">
              <span aria-live="polite">{index + 1} of {count}</span>
              <span className="ds-gallery-nav-end">
                <button type="button" className="ds-gallery-step ds-focusable" aria-label="Previous picture" onClick={() => go(-1)}><BackIcon /></button>
                <button type="button" className="ds-gallery-step ds-focusable" aria-label="Next picture" onClick={() => go(1)}><ChevronRightIcon /></button>
              </span>
            </div>
            <Dialog.Close className="ds-image-close ds-focusable" aria-label="Close"><CloseIcon /></Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
