'use client';

import { useAppState } from '@/lib/state/AppStateProvider';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { FormattedEvent } from '@/types/events';

export function EventsSection({ events }: { events: FormattedEvent[] }) {
  const { openRegisterModal } = useAppState();

  return (
    <section className="py-16 bg-pale-blue">
      <div className="max-w-screen-3xl w-full mx-auto px-4 sm:px-18">
        <SectionHeader
          kicker="Category 02"
          title="Events & Biennials"
          viewAllHref="/category/events"
          viewAllText="View all Events"
        />

        <div className="flex flex-col divide-y divide-border-subtle">
          {events.map((event) => {
            const isExternal = event.actionLink.startsWith('http');
            const isRegister = event.actionText === 'Request Pass';

            return (
              <div
                key={event.id}
                className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-space-md group"
              >
                <div className="flex items-start gap-space-md">
                  <div className="bg-primary text-on-primary px-3 py-3 text-center min-w-[64px] shrink-0">
                    <span className="block font-label-md text-[11px] uppercase tracking-widest text-primary-fixed-dim">
                      {event.month}
                    </span>
                    <span className="block font-serif text-2xl leading-none text-on-primary tabular-nums mt-0.5">
                      {event.day}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center flex-wrap gap-space-sm mb-1.5">
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 border border-border-subtle text-on-surface-variant font-label-md">
                        {event.category || 'Event'}
                      </span>
                      <span className="font-body-sm text-body-sm text-secondary">
                        {event.city}, {event.country} · {event.dates}
                      </span>
                    </div>

                    <h4 className="font-headline-sm text-headline-sm font-serif text-primary leading-snug group-hover:text-accent-rust transition-colors">
                      <a
                        href={event.actionLink}
                        target={isExternal ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                      >
                        {event.title}
                      </a>
                    </h4>

                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-1">
                      {event.description}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  {isRegister ? (
                    <button
                      type="button"
                      onClick={() => openRegisterModal(event)}
                      className="inline-flex items-center gap-1.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider font-semibold px-4 py-2 hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      <span>{event.actionText}</span>
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </button>
                  ) : (
                    <a
                      href={event.actionLink}
                      target={isExternal ? '_blank' : '_self'}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider font-semibold px-4 py-2 hover:bg-primary-container transition-colors"
                    >
                      <span>{event.actionText}</span>
                      <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}