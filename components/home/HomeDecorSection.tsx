import React from "react";
import { Link } from "../../lib/router";
import { SectionHeader } from "../shared/SectionHeader";
import type { HomeDecorArticle } from "@/types/homedecor";

interface HomeDecorSectionProps {
  articles: HomeDecorArticle[];
}

export function HomeDecorSection({
  articles,
}: HomeDecorSectionProps) {
  const formatDate = (date: string | null) => {
    if (!date) return "";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatCategory = (category: string) =>
    category
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

  const renderArticleImage = (
    article: HomeDecorArticle,
    aspectClass: string,
    imageClass: string,
  ) => (
    <div
      className={`relative ${aspectClass} overflow-hidden bg-slate-100 border border-slate-100`}
    >
      {article.featured_image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={article.featured_image}
          alt={article.title}
          referrerPolicy="no-referrer"
          className={imageClass}
          loading="lazy"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
          Image unavailable
        </div>
      )}
    </div>
  );

  const renderArticleMeta = (article: HomeDecorArticle) => (
    <div className="text-xs text-slate-400">
      {formatDate(article.published_at)}
      {article.read_time ? (
        <>
          <span className="mx-1.5">·</span>
          <span>{article.read_time} min read</span>
        </>
      ) : null}
    </div>
  );

  const featured = articles.find(
    (article) => article.layout_type === "featured",
  );

  const mediumArticles = articles.filter(
    (article) => article.layout_type === "medium",
  );

  const compactArticles = articles.filter(
    (article) => article.layout_type === "compact",
  );

  return (
    <section className="py-12 border-b border-slate-200">
      <div className="max-w-screen-3xl w-full mx-auto px-4 sm:px-18">
        <SectionHeader
          kicker="Spaces for everyday life"
          title="Home Decor"
          viewAllHref="/category/home-decor"
          viewAllText="View all Home Decor"
        />

        {articles.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No home decor articles available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-9 gap-8 lg:gap-10">
            {featured && (
              <div className="lg:col-span-4 flex flex-col group">
                {renderArticleImage(
                  featured,
                  "aspect-[6/3] mb-4",
                  "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]",
                )}

                <div className="text-xs uppercase tracking-wider text-slate-600 mb-1 font-bold">
                  {formatCategory(featured.category)}
                </div>

                <h3 className="text-[27px] font-serif text-navy leading-snug mb-2">
                  <Link href={`/home-decor/${featured.slug}`}>
                    {featured.title}
                  </Link>
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {featured.excerpt}
                </p>

                {renderArticleMeta(featured)}
              </div>
            )}

            {mediumArticles.map((article) => (
              <div
                key={article.id}
                className="lg:col-span-3 flex flex-col group"
              >
                {renderArticleImage(
                  article,
                  "aspect-[10/6.8] mb-3",
                  "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                )}

                <div className="text-xs uppercase tracking-wider text-slate-600 mb-1 font-bold">
                  {formatCategory(article.category)}
                </div>

                <h4 className="text-[22px] font-lora text-navy leading-snug mb-2">
                  <Link href={`/home-decor/${article.slug}`}>
                    {article.title}
                  </Link>
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed mb-3 line-clamp-3">
                  {article.excerpt}
                </p>

                {renderArticleMeta(article)}
              </div>
            ))}

            <div className="lg:col-span-2 flex flex-col justify-start divide-y divide-slate-200">
              {compactArticles.map((article, index) => (
                <div
                  key={article.id}
                  className={`${index === 0 ? "pb-5" : "py-5"} group`}
                >
                  <div className="text-xs uppercase tracking-wider text-slate-600 mb-1 font-bold">
                    {formatCategory(article.category)}
                  </div>

                  <h4 className="text-xl font-lora text-navy leading-snug mb-2">
                    <Link href={`/home-decor/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h4>

                  <p className="text-xs text-slate-600 leading-relaxed mb-2">
                    {article.excerpt}
                  </p>

                  {renderArticleMeta(article)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}