import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { isToken } from '@/lib/utils';
import type { Sponsor } from '@/types';

/*
 * A sponsor mark on a logo wall.
 *
 * Grayscale at rest and full colour on hover, so a row of logos in wildly
 * different brand colours reads as one tidy wall rather than a fruit salad.
 * On touch there is no hover, so the transition is a desktop nicety only and
 * nothing depends on it.
 */

interface SponsorLogoProps {
  sponsor: Sponsor;
}

export function SponsorLogo({ sponsor }: SponsorLogoProps) {
  const hasLink = sponsor.website !== null && !isToken(sponsor.website);

  const mark = (
    <ImagePlaceholder
      ratio="logo"
      src={sponsor.logo}
      label={sponsor.name}
      className="border-0 bg-transparent"
      imageClassName="max-h-[60px] grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100"
    />
  );

  const shell =
    'group flex min-h-[88px] w-full items-center justify-center rounded-lg border border-border bg-card p-5';

  if (!hasLink) {
    return (
      <div className={shell} title={sponsor.name}>
        {mark}
      </div>
    );
  }

  return (
    <a
      href={sponsor.website as string}
      target="_blank"
      rel="noreferrer noopener"
      title={sponsor.name}
      className={
        shell +
        ' transition-colors hover:border-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'
      }
    >
      {mark}
      <span className="sr-only">{sponsor.name}</span>
    </a>
  );
}
