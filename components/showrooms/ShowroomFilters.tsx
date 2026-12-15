'use client';

import React from 'react';
import type { ShowroomItem } from '@/types/editorial';

/** Derive a display label from a showroom's location fields. */
export function getShowroomLocation(room: ShowroomItem): string {
  if (room.city && room.country) return `${room.city}, ${room.country}`;
  if (room.city) return room.city;
  if (room.country) return room.country;
  return 'Other';
}

export function ShowroomFilters({
  showrooms,
  activeLocation,
  onLocationChange,
}: {
  showrooms: ShowroomItem[];
  activeLocation: string | null;
  onLocationChange: (location: string | null) => void;
}) {
  /* Count how many showrooms live in each location */
  const locationCounts = new Map<string, number>();
  showrooms.forEach((room) => {
    const loc = getShowroomLocation(room);
    locationCounts.set(loc, (locationCounts.get(loc) ?? 0) + 1);
  });

  const locations = Array.from(locationCounts.keys()).sort();

  const tabClass = (isActive: boolean) =>
    `text-sm pb-1 ${
      isActive
        ? 'font-bold text-[#000615] border-b-2 border-[#000615]'
        : 'text-gray-500 hover:text-[#000615] transition-colors'
    }`;

  return (
    <section className="max-w-7xl mx-auto px-6 w-full py-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-gray-200">

        <div className="flex flex-wrap items-center gap-6">
          <button
            onClick={() => onLocationChange(null)}
            className={tabClass(activeLocation === null)}
          >
            All Showrooms ({showrooms.length})
          </button>

          {locations.map((loc) => (
            <button
              key={loc}
              onClick={() => onLocationChange(loc)}
              className={tabClass(activeLocation === loc)}
            >
              {loc} ({locationCounts.get(loc)})
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}