import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import {
  AFFILIATION,
  OBJECTIVES,
  TIMELINE,
  TIMELINE_FALLBACK,
  VERTICALS,
  WHO_WE_ARE,
} from '@/data/club';

export default function About() {
  /*
   * A timeline with one or two entries reads worse than no timeline at all,
   * so below three milestones the section falls back to a single paragraph.
   */
  const showTimeline = TIMELINE.length >= 3;

  return (
    <>
      <SEO title="About | Grapevine" />

      <PageHeader
        title="About Grapevine"
        subtitle="Who we are and what we set out to do."
      />

      {/* ---------------------------------------------------------- */}
      {/* 2.1 Who We Are                                              */}
      {/* ---------------------------------------------------------- */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div className="flex flex-col gap-5">
            <SectionHeading title="Who We Are" />
            {WHO_WE_ARE.map((paragraph, index) => (
              <p
                key={index}
                className="max-w-prose leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Image leads on mobile would push the copy down, so it follows. */}
          <ImagePlaceholder
            ratio="4:3"
            label="Club group photo or event shot"
            src={null}
            className="w-full rounded-lg lg:sticky lg:top-28"
          />
        </div>
      </Section>

      {/* ---------------------------------------------------------- */}
      {/* 2.2 Our Objectives                                          */}
      {/* ---------------------------------------------------------- */}
      {OBJECTIVES.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading title="Our Objectives" />

          <ol className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:gap-y-8">
            {OBJECTIVES.map((objective, index) => (
              <li key={index} className="flex gap-4">
                <span
                  className="font-display text-2xl font-semibold leading-none text-accent/40 sm:text-3xl"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="flex-1 leading-relaxed text-foreground/85">{objective}</p>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 2.3 How We Are Structured                                   */}
      {/* ---------------------------------------------------------- */}
      {VERTICALS.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading
            title="How We Are Structured"
            subtitle="The club runs through focused verticals, each owning a distinct part of what we do."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {VERTICALS.map((vertical) => (
              <div
                key={vertical.id}
                className="flex flex-col gap-2 rounded-lg border border-border bg-card p-6"
              >
                <h3 className="font-display text-lg font-semibold">{vertical.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {vertical.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 2.4 Our Journey                                             */}
      {/* ---------------------------------------------------------- */}
      <Section className="border-t border-border">
        <SectionHeading title="Our Journey" />

        {showTimeline ? (
          <ol className="mt-10 max-w-2xl">
            {TIMELINE.map((entry, index) => (
              <li
                key={index}
                className="relative flex gap-5 pb-10 last:pb-0 sm:gap-8"
              >
                {/* Connector line, stopping at the last entry. */}
                {index < TIMELINE.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-4 h-full w-px bg-border sm:left-[7px]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-accent bg-background"
                />
                <div className="flex flex-1 flex-col gap-1.5">
                  <span className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent">
                    {entry.year}
                  </span>
                  <h3 className="font-display text-lg font-semibold">{entry.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    {entry.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-6 max-w-prose leading-relaxed text-muted-foreground">
            {TIMELINE_FALLBACK}
          </p>
        )}
      </Section>

      {/* ---------------------------------------------------------- */}
      {/* 2.5 Where We Sit                                            */}
      {/* ---------------------------------------------------------- */}
      <Section className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-5">
            <SectionHeading title="Where We Sit" />
            <p className="max-w-prose leading-relaxed text-muted-foreground">
              {AFFILIATION}
            </p>
          </div>

          <ImagePlaceholder
            ratio="16:9"
            label="Campus or department building"
            src={null}
            className="w-full rounded-lg"
          />
        </div>
      </Section>
    </>
  );
}
