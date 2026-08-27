import { Check, Download } from 'lucide-react';
import { Link } from 'react-router-dom';

import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { SectionHeading } from '@/components/SectionHeading';
import { SponsorLogo } from '@/components/SponsorLogo';
import { StatCounter } from '@/components/StatCounter';
import { Button } from '@/components/ui/button';
import { DECK_URL } from '@/data/club';
import {
  PARTNERSHIP_TIERS,
  PARTNER_BENEFITS,
  PARTNER_METRICS,
  WHY_PARTNER,
} from '@/data/sponsors';
import { getVisibleSponsors } from '@/lib/selectors';

export default function Sponsors() {
  /*
   * With the seeded empty sponsors array this is an empty list, so the Past
   * Associations section below does not render at all. That is deliberate: an
   * empty logo wall actively hurts a sponsorship pitch, so the section is
   * absent rather than present and bare.
   */
  const pastSponsors = getVisibleSponsors();

  return (
    <>
      <SEO title="Partner With Us | Grapevine" />

      <PageHeader
        title="Partner with Grapevine"
        subtitle="Reach an engaged management cohort at NIT Rourkela."
      />

      {/* ---------------------------------------------------------- */}
      {/* 6.1 Why Partner With Us                                     */}
      {/* ---------------------------------------------------------- */}
      <Section>
        <SectionHeading title="Why Partner With Us" />

        <div className="mt-6 flex max-w-prose flex-col gap-4">
          {WHY_PARTNER.map((paragraph, index) => (
            <p key={index} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {PARTNER_METRICS.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-border pt-12 lg:grid-cols-4">
            {PARTNER_METRICS.map((metric) => (
              <StatCounter
                key={metric.label}
                value={metric.value}
                label={metric.label}
              />
            ))}
          </dl>
        )}
      </Section>

      {/* ---------------------------------------------------------- */}
      {/* 6.2 What You Get                                            */}
      {/* ---------------------------------------------------------- */}
      {PARTNER_BENEFITS.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading title="What You Get" />

          <ol className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {PARTNER_BENEFITS.map((benefit, index) => (
              <li key={index} className="flex gap-3">
                <Check
                  className="mt-1 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span className="leading-relaxed text-foreground/85">{benefit}</span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 6.3 Ways to Work Together                                   */}
      {/* ---------------------------------------------------------- */}
      {PARTNERSHIP_TIERS.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading title="Ways to Work Together" />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
            {PARTNERSHIP_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="flex flex-col gap-2 rounded-lg border border-border bg-card p-6"
              >
                <h3 className="font-display text-lg font-semibold">{tier.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {tier.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 6.4 Past Associations, conditional                          */}
      {/* ---------------------------------------------------------- */}
      {pastSponsors.length > 0 && (
        <Section className="border-t border-border">
          <SectionHeading title="Past Associations" />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {pastSponsors.map((sponsor) => (
              <SponsorLogo key={sponsor.id} sponsor={sponsor} />
            ))}
          </div>
        </Section>
      )}

      {/* ---------------------------------------------------------- */}
      {/* 6.5 Get in Touch                                            */}
      {/* ---------------------------------------------------------- */}
      <Section className="border-t border-border bg-secondary/40">
        <div className="flex flex-col gap-5">
          <SectionHeading title="Let Us Talk" />
          <p className="max-w-prose leading-relaxed text-muted-foreground">
            Interested in working with Grapevine? We would be glad to share what we
            have planned for the coming session.
          </p>

          <div className="mt-2 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button asChild variant="accent" size="lg" className="w-full xs:w-auto">
              <Link to="/contact?category=sponsorship">Write to us</Link>
            </Button>

            {/*
              The deck button is gated on DECK_URL in src/data/club.ts, which is
              currently null. It appears the moment a real path is set there,
              and until then there is no button promising a file that does not
              exist.
            */}
            {DECK_URL && (
              <Button asChild variant="outline" size="lg" className="w-full xs:w-auto">
                <a href={DECK_URL} target="_blank" rel="noreferrer noopener">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download our deck (PDF)
                </a>
              </Button>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
