// components/trends/TrendsFilterBar.tsx
'use client';

import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import type { TrendItem } from '@/types/editorial';

const CATEGORY_LABELS: Record<string, string> = {
  color: 'Colour Narratives',
  material: 'Materiality & Surfaces',
  style: 'Style Shifts',
  technology: 'Technology',
  lifestyle: 'Lifestyle',
  furniture: 'Furniture',
  interior: 'Interior',
  general: 'General',
};

interface TrendsFilterBarProps {
  trends?: TrendItem[];
  onSearch?: (query: string) => void;
  onSort?: (sortType: string) => void;
  onFilter?: (category: string) => void;
}

export function TrendsFilterBar({
  trends = [],
  onSearch,
  onSort,
  onFilter,
}: TrendsFilterBarProps) {
  /* ── Build filters dynamically: { category: count } ── */
  const counts: Record<string, number> = {};
  trends.forEach((t) => {
    const cat = t.trend_category || 'general';
    counts[cat] = (counts[cat] || 0) + 1;
  });

  const filters: Array<{ label: string; value: string }> = [
    { label: `All Forecasts (${trends.length})`, value: 'all' },
    ...Object.entries(counts).map(([key, count]) => ({
      label: `${CATEGORY_LABELS[key] || key} (${count})`,
      value: key,
    })),
  ];

  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <section className="w-full px-gutter py-6 bg-surface-container-lowest z-30 shadow-sm backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setActiveFilter(filter.value);
                onFilter?.(filter.value);
              }}
              className={`font-label-md text-label-md uppercase tracking-wider px-4 py-2 font-semibold whitespace-nowrap transition-colors ${
                activeFilter === filter.value
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-offwhite text-on-surface hover:bg-surface-variant hover:text-primary'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                onSearch?.(e.target.value);
              }}
              placeholder="Search trend archives..."
              className="w-full bg-surface-offwhite font-body-sm text-body-sm px-3 py-2 pl-9 text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors"
            />
            <Search className="absolute left-2.5 top-2.5 w-4 h-4 text-outline" />
          </div>

          <div className="relative">
            <select
              onChange={(e) => onSort?.(e.target.value)}
              className="appearance-none bg-surface-offwhite font-label-md text-label-md uppercase tracking-wider px-4 py-2 pr-8 text-primary font-semibold focus:outline-none cursor-pointer"
            >
              <option value="latest">Latest Forecasts</option>
              <option value="most-read">Most Read</option>
              <option value="material-index">Material Index</option>
              <option value="editorial-choice">Editorial Choice</option>
            </select>
            <ChevronDown className="absolute right-2 top-2.5 w-4 h-4 text-primary pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}