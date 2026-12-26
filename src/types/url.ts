export type VisitEntry = {
  timestamp: string | number;
  ip?: string;
  userAgent?: string;
  referer?: string;
  country?: string;
  city?: string;
  continent?: string;
};

export type ShortUrlItem = {
  _id: string;
  shortId: string;
  redirectUrl: string;
  visitedHistory?: VisitEntry[];
  createdAt?: string;
  expiresAt?: string;
  clicks?: number;
};

export type DashboardUser = {
  id: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
  createdAt?: string | Date;
};
