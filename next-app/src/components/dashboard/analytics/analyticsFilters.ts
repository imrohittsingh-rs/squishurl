import type { ShortUrlItem, VisitEntry } from "@/types/url";

export type FlattenedVisit = VisitEntry & {
  urlItem: ShortUrlItem;
  timestampMs: number;
  country?: string;
  city?: string;
  continent?: string;
};

export type FilterKey =
  | "link"
  | "destination"
  | "country"
  | "city"
  | "continent"
  | "browser"
  | "os"
  | "device"
  | "referrer";

export type AnalyticsFilters = Partial<Record<FilterKey, string>>;

export function stripProtocol(rawUrl: string): string {
  return rawUrl.replace(/^https?:\/\//, "");
}

export function getHostname(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

const HOST_LABELS: Array<{ hosts: string[]; label: string }> = [
  { hosts: ["github.com"], label: "GitHub" },
  { hosts: ["linkedin.com"], label: "LinkedIn" },
  { hosts: ["x.com", "twitter.com"], label: "X (Twitter)" },
  { hosts: ["google.com"], label: "Google" },
  { hosts: ["facebook.com"], label: "Facebook" },
  { hosts: ["whatsapp.com", "web.whatsapp.com"], label: "WhatsApp" },
];

const DEVICE_LABEL_RULES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /ipad|tablet|playbook|silk|(android(?!.*mobi))/i, label: "Tablet" },
  { pattern: /mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i, label: "Mobile" },
];

const BROWSER_LABEL_RULES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /edg/i, label: "Edge" },
  { pattern: /chrome/i, label: "Chrome" },
  { pattern: /firefox/i, label: "Firefox" },
  { pattern: /safari/i, label: "Safari" },
];

const OS_LABEL_RULES: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /iphone|ipad|ios/i, label: "iOS" },
  { pattern: /android/i, label: "Android" },
  { pattern: /windows/i, label: "Windows" },
  { pattern: /mac os|macintosh/i, label: "macOS" },
  { pattern: /linux/i, label: "Linux" },
];

export function parseRefererLabel(referer?: string): string {
  if (!referer) return "Direct";
  const hostname = getHostname(referer);
  if (!hostname) return "Unknown";
  return HOST_LABELS.find((rule) => rule.hosts.includes(hostname))?.label ?? hostname;
}

export function parseDeviceLabel(userAgent = ""): string {
  if (!userAgent) return "Unknown";
  return DEVICE_LABEL_RULES.find((r) => r.pattern.test(userAgent))?.label ?? "Desktop";
}

export function parseBrowserLabel(userAgent = ""): string {
  return BROWSER_LABEL_RULES.find((r) => r.pattern.test(userAgent))?.label ?? "Other";
}

export function parseOSLabel(userAgent = ""): string {
  return OS_LABEL_RULES.find((r) => r.pattern.test(userAgent))?.label ?? "Other";
}

export function getVisitFilterValue(visit: FlattenedVisit, key: FilterKey): string {
  switch (key) {
    case "link":
      return visit.urlItem._id;
    case "destination":
      return visit.urlItem.redirectUrl;
    case "country":
      return visit.country?.trim() || "";
    case "city":
      return visit.city?.trim() || "";
    case "continent":
      return visit.continent?.trim() || "";
    case "browser":
      return parseBrowserLabel(visit.userAgent);
    case "os":
      return parseOSLabel(visit.userAgent);
    case "device":
      return parseDeviceLabel(visit.userAgent);
    case "referrer":
      return parseRefererLabel(visit.referer);
  }
}

export function matchesAnalyticsFilters(
  visit: FlattenedVisit,
  filters: AnalyticsFilters
): boolean {
  for (const [key, expected] of Object.entries(filters) as Array<
    [FilterKey, string | undefined]
  >) {
    if (!expected) continue;
    if (getVisitFilterValue(visit, key) !== expected) {
      return false;
    }
  }
  return true;
}

export const FILTER_LABELS: Record<FilterKey, string> = {
  link: "Link",
  destination: "Destination URL",
  country: "Country",
  city: "City",
  continent: "Continent",
  browser: "Browser",
  os: "OS",
  device: "Device",
  referrer: "Referrer",
};
