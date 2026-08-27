import { useState } from 'react';

import { BoardMemberCard } from '@/components/BoardMemberCard';
import { FilterTabs } from '@/components/FilterTabs';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { CLUB } from '@/data/club';
import { getBoardByYear, getBoardYears } from '@/lib/selectors';
import { VERTICAL_ORDER, VERTICAL_LABELS } from '@/types';

export default function ExecutiveBoard() {
  const years = getBoardYears();

  /* Default to the current session, falling back to the newest on record. */
  const [year, setYear] = useState(
    years.includes(CLUB.currentAcademicYear) ? CLUB.currentAcademicYear : (years[0] ?? ''),
  );

  const members = getBoardByYear(year);
  const officeBearers = members.filter((member) => member.isCore);

  return (
    <>
      <SEO title="Executive Board | Grapevine" />

      <PageHeader
        title="Executive Board"
        subtitle="The team running Grapevine this session."
      />

      <Section>
        {/* The year selector only earns its place with more than one session. */}
        {years.length > 1 && (
          <FilterTabs
            label="Filter by session"
            options={years.map((value) => ({ value, label: value }))}
            value={year}
            onChange={setYear}
            className="mb-12"
          />
        )}

        <div className="flex flex-col gap-14 lg:gap-16">
          {/* Office Bearers */}
          {officeBearers.length > 0 && (
            <div>
              <h2 className="mb-8 font-display text-2xl font-semibold sm:text-3xl">
                Office Bearers
              </h2>
              {/*
                Two across on phones, which keeps the square photos big enough
                to read faces, then four across from lg.
              */}
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                {officeBearers.map((member) => (
                  <BoardMemberCard key={member.id} member={member} />
                ))}
              </div>
            </div>
          )}

          {/*
            One group per vertical, in the fixed order from types/index.ts.
            A heading renders only when that vertical has at least one member
            this session, so unused verticals disappear rather than showing an
            empty row.
          */}
          {VERTICAL_ORDER.map((vertical) => {
            const group = members.filter((member) => member.vertical === vertical);
            if (group.length === 0) return null;

            return (
              <div key={vertical}>
                <h2 className="mb-8 font-display text-2xl font-semibold sm:text-3xl">
                  {VERTICAL_LABELS[vertical]}
                </h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                  {group.map((member) => (
                    <BoardMemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
