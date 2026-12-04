import { connection } from 'next/server';
import fetchApiResponse from '@/helper/api_data_store';
import type { EventItem } from '@/types/editorial';
import { EventHero } from '@/components/events/EventHero';
import { EventFilters } from '@/components/events/EventFilters';
import { UpcomingEvents } from '@/components/events/UpcomingEvents';
import { PastEvents } from '@/components/events/PastEvents';

/**
 * The API returns { events, pagination }, and your `fetchApiResponse` helper
 * wraps that as { meta, data }. We accept either shape here so this page
 * keeps working if the helper ever stops wrapping.
 */
type EventsPayload = {
  events?: EventItem[];
};

type WrappedEventsPayload = {
  meta?: { status?: number };
  data?: EventsPayload;
};

export default async function EventsPage() {
  await connection();

  let events: EventItem[] = [];

  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    const res = await fetchApiResponse<unknown>(
      `${baseUrl}/api/v1/events?limit=20`,
      { cache: 'no-store' }
    );

    // One cast, then all property access is safe.
    const payload = res as WrappedEventsPayload & EventsPayload;
    const maybeEvents = payload.data?.events ?? payload.events ?? [];
    events = Array.isArray(maybeEvents) ? maybeEvents : [];
  } catch (error) {
    console.error('Failed to load events:', error);
  }

  // Sort ascending so the API's row order never decides what's "featured"
  const sorted = [...events].sort(
    (a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
  );

  const now = new Date();
  const upcoming = sorted.filter((e) => new Date(e.start_date) >= now);
  const past = sorted.filter((e) => new Date(e.start_date) < now);

  // Prefer an upcoming event that has a cover image; else first upcoming; else newest overall
  const featuredEvent =
    upcoming.find((e) => e.featured_image) ??
    upcoming[0] ??
    sorted[sorted.length - 1];

  // Don't duplicate the hero in the list
  const upcomingEvents = upcoming.filter((e) => e.id !== featuredEvent?.id);

  // Archive: newest-first, max 3
  const pastEvents = past.slice(-3).reverse();

  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {featuredEvent && <EventHero event={featuredEvent} />}
      <EventFilters />
      {upcomingEvents.length > 0 && <UpcomingEvents events={upcomingEvents} />}
      {pastEvents.length > 0 && <PastEvents events={pastEvents} />}
    </div>
  );
}