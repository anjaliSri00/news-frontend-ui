// components/events/UpcomingEvents.tsx
import type { EventItem } from '@/types/editorial';
import { dayOfMonth, monthShort } from '@/types/format';

interface UpcomingEventsProps {
  events: EventItem[];
}

export function UpcomingEvents({ events }: UpcomingEventsProps) {
  return (
    <section className="w-full px-gutter py-space-lg">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-space-md">
          <h4 className="font-label-md uppercase tracking-widest text-on-surface-variant">
            Upcoming Events ({events.length})
          </h4>
          <span className="font-body-sm text-on-surface-variant">Showing chronological schedule</span>
        </div>

        <div className="flex flex-col gap-space-md">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-surface-container-lowest p-space-md flex flex-col md:flex-row justify-between items-start md:items-center gap-space-md transition-all hover:shadow-md"
            >
              <div className="flex items-center gap-space-md">
                {/* Date Badge */}
                <div className="bg-primary text-on-primary p-space-sm text-center min-w-[70px]">
                  <span className="block font-label-md uppercase tracking-widest text-primary-fixed-dim">
                    {monthShort(event.start_date)}
                  </span>
                  <span className="block font-headline-md text-on-primary">
                    {dayOfMonth(event.start_date)}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-space-sm mb-1">
                    <span className="text-xs uppercase tracking-wider px-2 py-0.5 border border-border-subtle text-on-surface-variant font-label-md">
                      {event.event_type}
                    </span>
                    <span className="font-body-sm text-on-surface-variant">
                      • {event.city}, {event.country}
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-primary mb-1">{event.title}</h3>
                  <p className="font-body-sm text-on-surface-variant">{event.venue}</p>
                </div>
              </div>

              <div className="flex items-center gap-space-sm w-full md:w-auto justify-end">
                <a
                  href={event.article_url ?? '#'}
                  className="bg-primary text-on-primary px-space-md py-space-xs font-label-md uppercase tracking-wider hover:bg-primary-container transition-colors"
                >
                  Register
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}