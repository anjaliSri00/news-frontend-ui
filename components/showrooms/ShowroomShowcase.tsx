'use client';

import React, { useState } from 'react';
import type { ShowroomItem } from '@/types/editorial';
import { ShowroomFilters } from './ShowroomFilters';
import { ShowroomGrid } from './ShowroomGrid';

function getLocation(room: ShowroomItem): string {
  if (room.city && room.country) return `${room.city}, ${room.country}`;
  if (room.city) return room.city;
  if (room.country) return room.country;
  return 'Other';
}

export function ShowroomShowcase({ showrooms }: { showrooms: ShowroomItem[] }) {
  const [activeLocation, setActiveLocation] = useState<string | null>(null);

  const filtered = activeLocation
    ? showrooms.filter((room) => getLocation(room) === activeLocation)
    : showrooms;

  return (
    <>
      <ShowroomFilters
        showrooms={showrooms}
        activeLocation={activeLocation}
        onLocationChange={setActiveLocation}
      />
      <ShowroomGrid showrooms={filtered} />
    </>
  );
}