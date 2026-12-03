'use client';

import React from 'react';
import { Link, usePathname } from '../../lib/router';
import { CATEGORIES } from '../../data/categories';
import { getCategoryBySlug } from '@/lib/services';

const SPECIAL_CATEGORY_SLUGS = new Set([
  'events',
  'designers',
  'furniture',  
  'design-tech',
  'showroom-showcase',
]);

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="bg-white max-sm:hidden border-b border-slate-200">
      <div className="max-w-screen-3xl w-full mx-auto px-4 lg:px-18">
        <div className="flex items-center justify-between overflow-x-auto no-scrollbar gap-8 sm:gap-10 lg:gap-14 py-3">
         {CATEGORIES.map((cat) => {
  // Will /category/:slug actually render, or 404?
  const resolvesAtCategoryRoute =
    SPECIAL_CATEGORY_SLUGS.has(cat.slug) ||
    Boolean(getCategoryBySlug(cat.slug));

  // If not → top-level /:slug, otherwise → /category/:slug
  const href = resolvesAtCategoryRoute
    ? `/category/${cat.slug}`
    : `/${cat.slug}`;

  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      key={cat.slug}
      href={href}
      className={`text-xs uppercase tracking-[0.12em] whitespace-nowrap transition-colors relative py-1 ${
        isActive
          ? 'text-navy font-semibold'
          : 'text-slate-700 hover:text-navy'
      }`}
    >
      <span>{cat.title}</span>
    </Link>
  );
})}
        </div>
      </div>
    </nav>
  );
}