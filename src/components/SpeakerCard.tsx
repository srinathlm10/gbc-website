import { Linkedin } from '@/components/BrandIcons';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { isToken } from '@/lib/utils';
import type { Speaker } from '@/types';

/*
 * Speaker or guest, shown on event and archive detail pages.
 *
 * Laid out as a horizontal row on mobile, where a grid of square photos would
 * waste most of the screen, and as a vertical card from sm upwards.
 */

interface SpeakerCardProps {
  speaker: Speaker;
}

export function SpeakerCard({ speaker }: SpeakerCardProps) {
  const hasLinkedIn = speaker.linkedin !== null && !isToken(speaker.linkedin);

  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4 sm:flex-col sm:items-start sm:gap-0 sm:p-0">
      <div className="w-20 shrink-0 overflow-hidden rounded-md bg-muted sm:w-full sm:rounded-none sm:rounded-t-lg">
        <ImagePlaceholder
          ratio="1:1"
          src={speaker.photo}
          label={speaker.name}
          className="w-full border-0"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:w-full sm:flex-none sm:gap-1 sm:p-5">
        <h4 className="font-display text-base font-semibold leading-snug">
          {speaker.name}
        </h4>
        <p className="text-sm text-muted-foreground">{speaker.designation}</p>
        <p className="text-sm font-medium text-accent">{speaker.company}</p>

        {hasLinkedIn && (
          <a
            href={speaker.linkedin as string}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={speaker.name + ' on LinkedIn'}
            className="mt-1.5 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
