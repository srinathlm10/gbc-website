import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect } from 'react';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import type { GalleryImage } from '@/types';

/*
 * Full screen image viewer built on the shadcn Dialog.
 *
 * Radix already handles Escape to close and the focus trap. This adds the
 * left and right arrow keys for stepping through the set, wrapping at both
 * ends so the viewer never dead ends.
 *
 * RESPONSIVE NOTE
 * The previous and next controls sit inside the frame on mobile, where there
 * is no room beside the image, and move outside it from sm upwards. Both are
 * 44px touch targets. Swipe is not implemented, the arrows plus tap to close
 * cover it without pulling in a gesture library.
 */

interface LightboxProps {
  images: GalleryImage[];
  /** Index of the open image. null closes the viewer. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

export function Lightbox({ images, index, onIndexChange }: LightboxProps) {
  const open = index !== null && index >= 0 && index < images.length;

  const step = useCallback(
    (delta: number) => {
      if (index === null || images.length === 0) return;
      /* Wrap around rather than stopping at either end. */
      const next = (index + delta + images.length) % images.length;
      onIndexChange(next);
    },
    [index, images.length, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, step]);

  if (!open) return null;

  const image = images[index];
  const showSteppers = images.length > 1;

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onIndexChange(null);
      }}
    >
      <DialogContent
        hideClose
        className="max-w-[min(96vw,1100px)] border-0 bg-transparent p-0 shadow-none sm:rounded-none"
      >
        <DialogTitle className="sr-only">{image.caption}</DialogTitle>

        <div className="relative">
          <div className="overflow-hidden rounded-lg bg-card">
            <ImagePlaceholder
              ratio="4:3"
              src={image.src}
              label={image.caption}
              className="w-full border-0"
              imageClassName="object-contain"
            />
          </div>

          {/* Close. Sits above the frame on every size. */}
          <button
            type="button"
            onClick={() => onIndexChange(null)}
            aria-label="Close"
            className="absolute -top-12 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full bg-panel-foreground/15 text-panel-foreground backdrop-blur transition-colors hover:bg-panel-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {showSteppers && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous image"
                className="absolute left-2 top-1/2 -translate-y-1/2 sm:-left-14 inline-flex h-11 w-11 items-center justify-center rounded-full bg-panel-foreground/15 text-panel-foreground backdrop-blur transition-colors hover:bg-panel-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next image"
                className="absolute right-2 top-1/2 -translate-y-1/2 sm:-right-14 inline-flex h-11 w-11 items-center justify-center rounded-full bg-panel-foreground/15 text-panel-foreground backdrop-blur transition-colors hover:bg-panel-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="mt-3 flex flex-col gap-1 px-1 text-center">
            <p className="text-sm text-panel-foreground/90 drop-shadow sm:text-base">
              {image.caption}
            </p>
            {showSteppers && (
              <p className="text-xs text-panel-foreground/60">
                {index + 1} of {images.length}
              </p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
