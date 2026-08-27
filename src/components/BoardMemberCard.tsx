import { Linkedin } from '@/components/BrandIcons';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { isToken } from '@/lib/utils';
import type { BoardMember } from '@/types';

/*
 * PHOTO HANDLING
 *
 * Submitted photographs will not match each other. They will arrive at
 * different crops, different lighting and different backgrounds, because they
 * always do. Two rules keep the grid intact regardless:
 *
 *   1. A hard square crop through aspect-square plus object-cover, so no
 *      portrait or landscape submission can change a card's height.
 *   2. A uniform muted background wash behind every photo, so a cut out on
 *      white and a photo on a dark wall still sit on the same ground.
 */

interface BoardMemberCardProps {
  member: BoardMember;
}

export function BoardMemberCard({ member }: BoardMemberCardProps) {
  const hasLinkedIn = member.linkedin !== null && !isToken(member.linkedin);

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card">
      <div className="bg-muted">
        <ImagePlaceholder
          ratio="1:1"
          src={member.photo}
          label={member.name}
          className="w-full border-0"
          imageClassName="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4 sm:p-5">
        <h3 className="font-display text-base font-semibold leading-snug sm:text-lg">
          {member.name}
        </h3>
        <p className="text-sm font-medium text-accent">{member.role}</p>
        <p className="text-xs text-muted-foreground sm:text-sm">{member.batch}</p>

        {hasLinkedIn && (
          <a
            href={member.linkedin as string}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={member.name + ' on LinkedIn'}
            className="mt-2 inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
