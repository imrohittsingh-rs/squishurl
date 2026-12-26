import type { ShortUrlItem, VisitEntry } from "@/types/url";

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.message || "Request failed");
  }
  return payload as T;
}

export async function generateShortURL(url: string) {
  const res = await fetch("/api/urls", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  return parseJsonResponse<{ data: ShortUrlItem }>(res);
}

export async function getGuestUrl() {
  const res = await fetch("/api/urls/guest", { cache: "no-store" });
  return parseJsonResponse<{ data: ShortUrlItem | null }>(res);
}

export async function getUserUrls() {
  const res = await fetch("/api/urls", { cache: "no-store" });
  return parseJsonResponse<{ data: ShortUrlItem[] }>(res);
}

export async function getAnalytics(shortId: string) {
  const res = await fetch(
    `/api/urls/analytics/${encodeURIComponent(shortId)}`,
    { cache: "no-store" }
  );
  return parseJsonResponse<{
    data: { totalClicks: number; visitedHistory: VisitEntry[] };
  }>(res);
}

export async function deleteUrl(id: string) {
  const res = await fetch(`/api/urls/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return parseJsonResponse<{ data: ShortUrlItem }>(res);
}

export async function updateUrl(id: string, url: string) {
  const res = await fetch(`/api/urls/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  });
  return parseJsonResponse<{ data: ShortUrlItem }>(res);
}
