import React from 'react';
import type { Metadata } from 'next';
import fetchApiResponse from '@/helper/api_data_store';
import type { ShowroomItem } from '@/types/editorial';
import { ShowroomHero } from '@/components/showrooms/ShowroomHero';
import { ShowroomShowcase } from '@/components/showrooms/ShowroomShowcase';
import { ShowroomMap } from '@/components/showrooms/ShowroomMap';

export const metadata: Metadata = {
  title: 'Showroom Showcase · Form & Field',
  description:
    'An exclusive curatorial review of world-class architectural showrooms.',
};

export default async function ShowroomsPage() {
  let showrooms: ShowroomItem[] = [];

  try {
    const res = await fetchApiResponse<{ showrooms: ShowroomItem[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/showrooms?limit=12`,
      { cache: 'no-store' }
    );
    if (res.meta?.status === 200 && res.data?.showrooms) {
      showrooms = res.data.showrooms;
    }
  } catch (error) {
    console.error('Failed to load showrooms:', error);
  }

  /* ── Latest featured → hero ── */
  const featuredShowroom =
    showrooms
      .filter((room) => room.layout_type === 'featured')
      .sort(
        (a, b) =>
          new Date(b.published_at ?? 0).getTime() -
          new Date(a.published_at ?? 0).getTime()
      )[0] ?? null;

  /* ── Everything else → grid (filters operate on this list) ── */
  const gridShowrooms = showrooms.filter(
    (room) => room.id !== featuredShowroom?.id
  );

  return (
    <div className="flex flex-col w-full bg-[#fcf9f8]">
      <ShowroomHero featuredShowroom={featuredShowroom} />
      <ShowroomShowcase showrooms={gridShowrooms} />
      <ShowroomMap featuredShowroom={featuredShowroom} />
    </div>
  );
}