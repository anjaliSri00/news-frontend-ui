// components/events/EventHero.tsx
import type { EventItem } from '@/types/editorial';
import { formatDateRange } from '@/types/format';

interface EventHeroProps {
  event: EventItem;
}

export function EventHero({ event }: EventHeroProps) {
  return (
    <section className="w-full px-gutter pt-space-md pb-space-lg">
      <div className="relative w-full overflow-hidden bg-primary text-on-primary min-h-[500px] flex flex-col justify-between p-space-lg shadow-xl">
        {event.featured_image && (
          <div
            className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity bg-cover bg-center"
            role="img"
            aria-label={event.title}
            style={{ backgroundImage: `url('${event.featured_image}')` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent z-0" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-space-sm">
          <div className="flex items-center gap-space-xs">
            <span
              className="material-symbols-outlined text-primary-fixed-dim"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              star
            </span>
            <span className="font-label-md text-primary-fixed-dim uppercase tracking-widest">
              Featured Event
            </span>
          </div>
          <div className="flex items-center gap-space-xs border border-border-subtle/30 px-space-sm py-space-xs bg-surface/10 backdrop-blur-md">
            <span className="material-symbols-outlined text-sm">calendar_month</span>
            <span className="font-label-md text-on-primary">
              {formatDateRange(event.start_date, event.end_date)}
            </span>
          </div>
        </div>

        <div className="relative z-10 max-w-3xl mt-space-xl">
          <span className="font-label-md uppercase text-primary-fixed-dim tracking-widest block mb-space-xs">
            {event.city}, {event.country}
          </span>
          <h2 className="font-headline-xl text-on-primary mb-space-md">{event.title}</h2>
          <p className="font-body-lg text-surface-container-high/90 max-w-2xl mb-space-md font-light">
            {event.excerpt}
          </p>
          <div className="flex flex-wrap gap-space-sm items-center">
            <a
              href={event.article_url ?? '#'}
              className="bg-primary text-on-primary border border-primary-fixed-dim px-space-md py-space-xs font-label-md uppercase tracking-wider hover:bg-primary-fixed hover:text-on-primary-fixed transition-all cursor-pointer"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}