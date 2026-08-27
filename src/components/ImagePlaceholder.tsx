import { ImageIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

/*
 * The site ships with no photography, so nothing may render a bare <img> at a
 * path that does not exist. Every image slot goes through this component.
 *
 * Pass src when a real file exists and it renders the photograph. Pass null,
 * which is the current state of all seeded content, and it renders a neutral
 * block at the correct aspect ratio with a label saying what belongs there.
 * Either way the layout reserves the same space, so filling images in later
 * cannot shift the page around.
 */

export type ImageRatio = '21:9' | '16:9' | '4:3' | '1:1' | 'logo';

/*
 * Target dimensions per ratio, kept here as documentation for whoever supplies
 * the real files:
 *
 *   21:9   1920 x 823    hero background
 *   16:9   1200 x 675    event cover
 *   4:3    1200 x 900    gallery image
 *   1:1    600 x 600     board member, 400 x 400 speaker
 *   logo   contain, max height 60px, grayscale
 */
const ratioClasses: Record<ImageRatio, string> = {
  '21:9': 'aspect-[21/9]',
  '16:9': 'aspect-[16/9]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  logo: 'h-[60px] w-full',
};

interface ImagePlaceholderProps {
  ratio: ImageRatio;
  /** What belongs in this slot, shown on the placeholder block. */
  label: string;
  /** Real image path. Null renders the placeholder block instead. */
  src?: string | null;
  className?: string;
  /** Rounding and other visual treatment applied to both states. */
  imageClassName?: string;
  /**
   * For images that sit BEHIND other content, such as the hero background.
   *
   * Renders the neutral block and the icon but not the label text, because a
   * centred caption underneath a headline collides with it and reads as a
   * rendering fault. The label is still exposed to screen readers, and once a
   * real photograph is supplied this prop changes nothing at all.
   */
  decorative?: boolean;
}

export function ImagePlaceholder({
  ratio,
  label,
  src = null,
  className,
  imageClassName,
  decorative = false,
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <div className={cn('overflow-hidden bg-muted', ratioClasses[ratio], className)}>
        <img
          src={src}
          alt={label}
          loading="lazy"
          className={cn(
            'h-full w-full',
            ratio === 'logo' ? 'object-contain' : 'object-cover',
            imageClassName,
          )}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={'Image placeholder: ' + label}
      className={cn(
        'flex flex-col items-center justify-center gap-2 border border-dashed border-border bg-muted/60 p-4 text-center',
        ratioClasses[ratio],
        className,
        imageClassName,
      )}
    >
      <ImageIcon
        className={cn(
          'h-5 w-5 shrink-0 text-muted-foreground/70',
          decorative && 'opacity-40',
        )}
        aria-hidden="true"
      />
      {!decorative && (
        <span className="max-w-[36ch] text-[11px] font-medium uppercase leading-tight tracking-[0.12em] text-muted-foreground/80">
          {label}
        </span>
      )}
    </div>
  );
}
