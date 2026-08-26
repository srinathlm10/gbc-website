/*
 * SELECTORS
 * =========
 *
 * Every read of the content in src/data/ goes through a function in this file.
 * Components must not filter the raw arrays inline. Keeping the logic here
 * means a rule like "unpublished events never render" is written once and
 * cannot be forgotten on a new page.
 *
 * All functions are pure. They read the imported arrays and return new arrays.
 * Nothing here mutates the source data.
 */

import { boardMembers } from '@/data/board';
import { events } from '@/data/events';
import { galleryImages } from '@/data/gallery';
import { speakers } from '@/data/speakers';
import { sponsors } from '@/data/sponsors';
import type { BoardMember, Event, GalleryImage, Speaker, Sponsor } from '@/types';

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

/* Drafts never reach the site, whatever their status. */
const published = (event: Event): boolean => event.isPublished;

/**
 * Upcoming events, soonest first. Powers the /events page and the Next Up
 * section on the Home page.
 */
export function getUpcomingEvents(): Event[] {
  return events
    .filter((event) => published(event) && event.status === 'upcoming')
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}

/**
 * Completed events, newest first. Powers the /archive page and the Recent
 * Activities section on the Home page. Cancelled events appear nowhere.
 */
export function getCompletedEvents(): Event[] {
  return events
    .filter((event) => published(event) && event.status === 'completed')
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
}

/**
 * Look up a single event by its slug, for the detail pages. Returns undefined
 * for an unknown or unpublished slug, which the route renders as a 404.
 */
export function getEventBySlug(slug: string): Event | undefined {
  return events.find((event) => published(event) && event.slug === slug);
}

/** Speakers attached to an event, in the order listed on the event. */
export function getSpeakersForEvent(event: Event): Speaker[] {
  return event.speakerIds
    .map((id) => speakers.find((speaker) => speaker.id === id))
    .filter((speaker): speaker is Speaker => speaker !== undefined);
}

/** Sponsors credited on an event. Hidden sponsors are excluded. */
export function getSponsorsForEvent(event: Event): Sponsor[] {
  return event.sponsorIds
    .map((id) => sponsors.find((sponsor) => sponsor.id === id))
    .filter((sponsor): sponsor is Sponsor => sponsor !== undefined && sponsor.isVisible);
}

/** Every photograph attached to one event. */
export function getGalleryForEvent(eventId: string): GalleryImage[] {
  return galleryImages.filter((image) => image.eventId === eventId);
}

/** Every photograph across every event, for the Gallery page. */
export function getAllGalleryImages(): GalleryImage[] {
  return [...galleryImages];
}

/**
 * Events that have at least one photograph, newest first. The Gallery page
 * uses this to decide between one mixed grid and per-event album sections.
 */
export function getEventsWithGallery(): Event[] {
  return getCompletedEvents().filter((event) => getGalleryForEvent(event.id).length > 0);
}

/* ------------------------------------------------------------------ */
/* Board                                                               */
/* ------------------------------------------------------------------ */

/** Everyone on the board for one session, in display order. */
export function getBoardByYear(year: string): BoardMember[] {
  return boardMembers
    .filter((member) => member.academicYear === year)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/** Office bearers for one session. Also drives the Home page board preview. */
export function getCoreBoardByYear(year: string): BoardMember[] {
  return getBoardByYear(year).filter((member) => member.isCore);
}

/**
 * Board sessions that actually have members, newest first. Powers the year
 * selector, so a session with no one in it never gets a tab.
 */
export function getBoardYears(): string[] {
  const years = new Set(boardMembers.map((member) => member.academicYear));
  return [...years].sort((a, b) => b.localeCompare(a));
}

/* ------------------------------------------------------------------ */
/* Academic years                                                      */
/* ------------------------------------------------------------------ */

/**
 * Every academic year that has at least one completed event, newest first.
 * Powers the year filter on the Archive page.
 */
export function getAcademicYears(): string[] {
  const years = new Set(getCompletedEvents().map((event) => event.academicYear));
  return [...years].sort((a, b) => b.localeCompare(a));
}

/* ------------------------------------------------------------------ */
/* Sponsors                                                            */
/* ------------------------------------------------------------------ */

/**
 * Sponsors cleared for display. While this returns an empty array the Past
 * Associations section on the Sponsors page does not render at all.
 */
export function getVisibleSponsors(): Sponsor[] {
  return sponsors.filter((sponsor) => sponsor.isVisible);
}
