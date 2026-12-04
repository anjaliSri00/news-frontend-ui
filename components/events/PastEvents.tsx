// components/events/PastEvents.tsx
import type { EventItem } from '@/types/editorial';
import { monthYear } from '@/types/format';

interface PastEventsProps {
  events: EventItem[];
}

export function PastEvents({ events }: PastEventsProps) {
  return (
    <section className="w-full px-gutter py-space-lg bg-surface-container-low border-t border-border-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-space-md">
          <div>
            <span className="font-label-md text-on-surface-variant uppercase tracking-widest block mb-space-xs">
              Archive
            </span>
            <h3 className="font-headline-md text-primary">Past Events &amp; Symposia</h3>
          </div>
          <span className="font-body-sm text-on-surface-variant hidden md:inline">
            Access recorded keynotes and session transcripts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-surface-container-lowest p-space-md flex flex-col justify-between"
            >
              <div>
                <div
                  className="w-full h-48 bg-cover bg-center mb-space-sm opacity-90 bg-surface-container-high"
                  role="img"
                  aria-label={event.title}
                  style={
                    event.featured_image
                      ? { backgroundImage: `url('${event.featured_image}')` }
                      : undefined
                  }
                />
                <span className="font-label-md text-on-surface-variant uppercase tracking-wider block mb-1">
                  {event.city} • {monthYear(event.start_date)}
                </span>
                <h4 className="font-headline-sm text-primary mb-space-xs">{event.title}</h4>
                <p className="font-body-sm text-on-surface-variant mb-space-sm">{event.excerpt}</p>
              </div>
              <a
                href={event.article_url ?? '#'}
                className="font-label-md text-primary uppercase tracking-wider flex items-center gap-1 hover:text-on-surface-variant"
              >
                View Proceedings <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}