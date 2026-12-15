import React from 'react';
import type { Metadata } from 'next';
import fetchApiResponse from '@/helper/api_data_store';
import { TrendItem } from '@/types/editorial';
import { TrendsHero } from '@/components/trends/TrendsHero';
import { TrendsLeadStory } from '@/components/trends/TrendsLeadStory';
import { TrendsFilterBar } from '@/components/trends/TrendsFilterBar';
import { TrendsPaletteSection } from '@/components/trends/TrendsPaletteSection';
import { TrendsGrid } from '@/components/trends/TrendsGrid';
import { TrendsNewsletter } from '@/components/trends/TrendsNewsletter';

export const metadata: Metadata = {
  title: 'Trends: Beyond the Moodboard · Form & Field',
  description:
    'Investigating cyclical aesthetics, emerging pigment science, bio-circular materiality.',
};

export default async function TrendsCategoryPage() {
  let trends: TrendItem[] = [];

  try {
    const res = await fetchApiResponse<{ trends: TrendItem[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/trends?limit=10`,
      { cache: 'no-store' }
    );
    console.log('Trends API response:', JSON.stringify(res, null, 2));
  console.log('Response status:', res.meta?.status);
  console.log('Response data:', res.data);

    if (res.meta?.status === 200 && res.data?.trends) {
      trends = res.data.trends;
    }
  } catch (error) {
    console.error('Failed to load trends:', error);
  }

  /* ── Filter out inactive trends (admin sets is_active = false) ── */
const activeTrends = trends.filter((t) => t.is_active !== false);

  /* ── Lead selection priority: hero → featured → first available ── */
  const leadTrend =
    activeTrends.find((t) => t.layout_type === 'hero') ||
    activeTrends.find((t) => t.layout_type === 'featured') ||
    activeTrends[0];

  /* ── Grid: everything except the lead; exclude hero/featured layouts ── */
  const gridTrends = activeTrends.filter(
    (t) =>
      t.id !== leadTrend?.id &&
      t.layout_type !== 'hero' &&
      t.layout_type !== 'featured'
  );

  return (
    <div className="flex flex-col w-full bg-[#fcf9f8]">
      {/* 1. Header */}
      <TrendsHero totalTrends={activeTrends.length} trends={activeTrends} />

      {/* 2. Lead Story (Hero Block) */}
      {leadTrend && <TrendsLeadStory trend={leadTrend} trends={activeTrends} />}

      {/* 3. Filter Bar */}
      <TrendsFilterBar trends={activeTrends} />

      {/* 4. Material Palette Section */}
      <TrendsPaletteSection trends={activeTrends} />

      {/* 5. Main Grid */}
      <TrendsGrid trends={gridTrends} />

      {/* 6. Newsletter/Archival */}
      <TrendsNewsletter />
    </div>
  );
}