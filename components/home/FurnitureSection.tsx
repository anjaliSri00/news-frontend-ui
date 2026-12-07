import React from 'react';
import { Link } from '../../lib/router';
import { SectionHeader } from '../shared/SectionHeader';
import { FurnitureItem } from '../../types/editorial';

interface FurnitureSectionProps {
  items: FurnitureItem[];
}

export function FurnitureSection({
  items,
}: FurnitureSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="py-12 border-b border-slate-200">
      <div className="max-w-screen-3xl w-full mx-auto px-4 sm:px-18">
        <SectionHeader
          kicker="Form, function, staying power"
          title="Furniture"
          viewAllHref="/category/furniture"
          viewAllText="View all Furniture"
        />

        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-6 scrollbar-hide">
          {items.map((item) => (
            <div
              key={item.id}
              className="shrink-0 w-[85vw] sm:w-82.5 lg:w-85 bg-white hover:bg-pale-blue shadow p-6 sm:p-8 flex flex-col group transition-shadow hover:shadow-md snap-start"
            >
              <div className="relative aspect-10/12 overflow-hidden bg-slate-100 mb-3 border border-slate-100">
                {item.featured_image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.featured_image_url}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    No Image
                  </div>
                )}
              </div>

              <div className="text-xs uppercase tracking-wider text-slate-500 mb-1 font-medium">
                {item.category?.[0] || 'Design evolution'}
              </div>

              <h3 className="text-lg font-serif text-navy transition-colors leading-snug mb-2 line-clamp-2">
                <Link href={`/article/${item.slug}?type=furniture`}>
                  {item.title}
                </Link>
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                {item.excerpt}
              </p>

              <div className="mt-auto text-xs text-slate-400">
                {item.read_time} min read
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
