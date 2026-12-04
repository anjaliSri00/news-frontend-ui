// app/page.tsx
import { connection } from "next/server";
import fetchApiResponse from "@/helper/api_data_store";
import type { EventWebsitePayload, FormattedEvent } from "@/types/events";
import { FeaturedHeroSection } from "@/components/home/FeaturedHeroSection";
import { TrendingSection } from "@/components/home/TrendingSection";
import { LatestNewsSection } from "@/components/home/LatestNewsSection";
import { HomeDecorSection } from "@/components/home/HomeDecorSection";
import { EventsSection } from "@/components/home/EventsSection";
import { TrendsSection } from "@/components/home/TrendsSection";
import { DesignersSection } from "@/components/home/DesignersSection";
import { DesignTechSection } from "@/components/home/DesignTechSection";
import { FurnitureSection } from "@/components/home/FurnitureSection";
import { ShowroomSection } from "@/components/home/ShowroomSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { EditorialDeskSection } from "@/components/home/EditorialDeskSection";
import { SpecialReportsSection } from "@/components/home/SpecialReportsSection";
import { NewsletterBand } from "@/components/shared/NewsletterBand";
import { OverviewResponse } from "@/types/overview";
import { HomeDecorResponse } from "@/types/homedecor";
import type { LatestNewsResponse } from "@/types/latest-news";
import { TrendingNewsResponse } from "@/types/trending";
import { SpecialReportsResponse } from "@/types/special-reports";
import { TrendItem, FurnitureItem, DesignTechItem, ProjectItem, ProductItem, EditorialItem, InterviewDesigner } from "@/types/editorial";
import { DesignersResponse, Designer } from "@/types/designers";
import { ShowroomItem } from "@/types/editorial";

async function getShowrooms(): Promise<ShowroomItem[]> {
  try {
    const res = await fetchApiResponse<{
      showrooms: ShowroomItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/showrooms?limit=3`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200) {
      return res.data?.showrooms ?? [];
    }
  } catch (err) {
    console.error("Failed to load showrooms:", err);
  }

  return [];
}

async function getEditorialDesk() {
  try {
    const [editorialRes, designerRes] = await Promise.all([
      fetchApiResponse<{
        editorials: EditorialItem[];
      }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/editorials?limit=3`, {
        cache: "no-store",
      }),

      fetchApiResponse<{
        designers: InterviewDesigner[];
      }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/designers?limit=2`, {
        cache: "no-store",
      }),
    ]);

    return {
      editorials:
        editorialRes.meta?.status === 200
          ? (editorialRes.data?.editorials ?? [])
          : [],

      designers:
        designerRes.meta?.status === 200
          ? (designerRes.data?.designers ?? [])
          : [],
    };
  } catch (err) {
    console.error("Failed to load editorial desk:", err);

    return {
      editorials: [],
      designers: [],
    };
  }
}

async function getHomeEvents(): Promise<FormattedEvent[]> {
  try {
    const res = await fetchApiResponse<{ events: EventWebsitePayload[] }>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/events?status=published&limit=3`,
      { cache: "no-store" },
    );

    if (res.meta?.status !== 200 || !res.data?.events) return [];

    return res.data.events.map((e) => {
      const startDate = new Date(e.start_date);
      const endDate = new Date(e.end_date || e.start_date);

      const startDay = String(startDate.getDate()).padStart(2, "0");
      const startMonth = startDate
        .toLocaleString("en-US", { month: "short" })
        .toUpperCase();
      const endDay = String(endDate.getDate()).padStart(2, "0");
      const endMonth = endDate
        .toLocaleString("en-US", { month: "short" })
        .toUpperCase();

      const startYear = startDate.getFullYear();
      const endYear = endDate.getFullYear();

      let dates = `${startDay} ${startMonth}`;
      if (e.end_date && e.start_date !== e.end_date) {
        if (startYear !== endYear) {
          dates = `${startDay} ${startMonth} ${startYear} – ${endDay} ${endMonth} ${endYear}`;
        } else if (startMonth !== endMonth) {
          dates = `${startDay} ${startMonth} – ${endDay} ${endMonth}`;
        } else {
          dates = `${startDay} – ${endDay} ${startMonth}`;
        }
      }

      const actionLink =
        e.article_url || e.registration_url || `/article/${e.id}?type=event`;
      const actionText = e.article_url
        ? "Read Article"
        : e.registration_url
          ? "Request Pass"
          : "View Event";

      return {
        ...e,
        day: startDay,
        month: startMonth,
        dates,
        description: e.excerpt || e.venue,
        actionLink,
        actionText,
      };
    });
  } catch (err) {
    console.error("Failed to load home events:", err);
    return [];
  }
}

async function getOverview(): Promise<OverviewResponse | null> {
  try {
    const res = await fetchApiResponse<OverviewResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/overview`,
      { cache: "no-store" },
    );
    if (res.meta?.status === 200 && res.data) return res.data;
  } catch (err) {
    console.error("Failed to load overview:", err);
  }
  return null;
}

async function getHomeDecor(): Promise<HomeDecorResponse | null> {
  try {
    const res = await fetchApiResponse<HomeDecorResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/home-decor`,
      {
        cache: "no-store",
      },
    );
    if (res.meta?.status === 200 && res.data) {
      return res.data;
    }
  } catch (err) {
    console.error("Failed to load home decor:", err);
  }
  return null;
}

async function getLatestNews(): Promise<LatestNewsResponse | null> {
  try {
    const res = await fetchApiResponse<LatestNewsResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=latest`,
      {
        cache: "no-store",
      },
    );

    if (res.meta?.status === 200 && res.data) {
      return res.data;
    }
  } catch (err) {
    console.error("Failed to load latest news:", err);
  }

  return null;
}

async function getTrendingNews(): Promise<TrendingNewsResponse | null> {
  try {
    const res = await fetchApiResponse<TrendingNewsResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=trending`,
      {
        cache: "no-store",
      },
    );

    if (res.meta?.status === 200 && res.data) {
      return res.data;
    }
  } catch (err) {
    console.error("Failed to load trending news:", err);
  }

  return null;
}

async function getTrends(): Promise<TrendItem[]> {
  try {
    const res = await fetchApiResponse<{
      trends: TrendItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/trends?limit=3`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200) {
      return res.data?.trends ?? [];
    }
  } catch (err) {
    console.error("Failed to load trends:", err);
  }

  return [];
}

async function getSpecialReports(): Promise<SpecialReportsResponse | null> {
  try {
    const res = await fetchApiResponse<SpecialReportsResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?news_type=special`,
      {
        cache: "no-store",
      },
    );

    if (res.meta?.status === 200 && res.data) {
      return {
        news: res.data.news.slice(0, 3),
      };
    }
  } catch (err) {
    console.error("Failed to load special reports:", err);
  }

  return null;
}

async function getDesigners(): Promise<Designer[]> {
  try {
    const res = await fetchApiResponse<DesignersResponse>(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/designers?limit=6`,
      {
        cache: "no-store",
      },
    );

    if (res.meta?.status === 200) {
      return res.data?.designers ?? [];
    }
  } catch (err) {
    console.error("Failed to load designers:", err);
  }

  return [];
}

async function getFurniture(): Promise<FurnitureItem[]> {
  try {
    const res = await fetchApiResponse<{
      furniture: FurnitureItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/furniture?limit=4`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200) {
      return res.data?.furniture ?? [];
    }
  } catch (err) {
    console.error("Failed to load furniture:", err);
  }

  return [];
}

async function getProjects(): Promise<ProjectItem[]> {
  try {
    const res = await fetchApiResponse<{
      projects: ProjectItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/projects?limit=4`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200) {
      return res.data?.projects ?? [];
    }
  } catch (err) {
    console.error("Failed to load projects:", err);
  }

  return [];
}

async function getDesignTech(): Promise<DesignTechItem[]> {
  try {
    const res = await fetchApiResponse<{
      design_tech: DesignTechItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/design-tech`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200 && Array.isArray(res.data?.design_tech)) {
      return res.data.design_tech;
    }
  } catch (err) {
    console.error("Failed to load design tech:", err);
  }

  return [];
}

async function getProducts(): Promise<ProductItem[]> {
  try {
    const res = await fetchApiResponse<{
      products: ProductItem[];
    }>(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/products?limit=4`, {
      cache: "no-store",
    });

    if (res.meta?.status === 200) {
      return res.data?.products ?? [];
    }
  } catch (err) {
    console.error("Failed to load products:", err);
  }

  return [];
}

export default async function Home() {
  await connection();
  const [
    overview,
    events,
    homeDecor,
    latestNews,
    trendingNews,
    specialReports,
    trends,
    designers,
    furniture,
    showrooms,
    designTech,
    projects,
    products,
    editorialDesk,
  ] = await Promise.all([
    getOverview(),
    getHomeEvents(),
    getHomeDecor(),
    getLatestNews(),
    getTrendingNews(),
    getSpecialReports(),
    getTrends(),
    getDesigners(),
    getFurniture(),
    getShowrooms(),
    getDesignTech(),
    getProjects(),
    getProducts(),
    getEditorialDesk(),
  ]);

  return (
    <div className="bg-background">
      {/* 1. Featured Stories (asymmetric grid) */}
      {overview && <FeaturedHeroSection data={overview} />}

      {/* 2. Trending Stories (numbered 01-04) */}
      {trendingNews && <TrendingSection articles={trendingNews.news ?? []} />}

      {/* 3. Latest News (Tokyo lead + 2x2 grid) */}
      {latestNews && <LatestNewsSection articles={latestNews.news ?? []} />}
      {/* 4. Home Decor */}
      {homeDecor && <HomeDecorSection articles={homeDecor.home_decor ?? []} />}

      {/* 5. Events & Industry Updates — data from server */}
      {events.length > 0 && <EventsSection events={events} />}

      {/* 6. Trends */}
      {trends.length > 0 && <TrendsSection trends={trends} />}

      {/* 7. Designers */}
      {designers.length > 0 && <DesignersSection designers={designers} />}
      {/* 8. Design Tech / Technology Hub */}
      {designTech.length > 0 && <DesignTechSection articles={designTech} />}

      {/* 9. Furniture */}
      {furniture.length > 0 && <FurnitureSection items={furniture} />}
      {/* 11. Showroom Showcase */}
      {showrooms.length > 0 && <ShowroomSection showrooms={showrooms} />}

      {/* 12. Projects */}
      {projects.length > 0 && <ProjectsSection projects={projects} />}

      {/* 13. Products */}
      {products.length > 0 && <ProductsSection products={products} />}

      {/* 14. Editorial Desk & Designer Interviews */}
      <EditorialDeskSection
        editorials={editorialDesk.editorials}
        designers={editorialDesk.designers}
      />

      {/* 15. Special Reports (Dark band) */}
      {specialReports && (
        <SpecialReportsSection reports={specialReports.news ?? []} />
      )}

      {/* 16. Podcast & Video — currently disabled */}
      {/* <PodcastVideoSection /> */}

      {/* 17. The Daily Brief Newsletter */}
      <NewsletterBand />
    </div>
  );
}
