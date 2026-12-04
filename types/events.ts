// types/events.ts
export interface EventWebsitePayload {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  start_date: string;
  end_date: string | null;
  venue: string;
  city: string;
  country: string;
  registration_url?: string | null;
  article_url?: string | null;
  status: string;
}

export interface FormattedEvent extends EventWebsitePayload {
  day: string;
  month: string;
  dates: string;
  description: string;
  actionLink: string;
  actionText: string;
}