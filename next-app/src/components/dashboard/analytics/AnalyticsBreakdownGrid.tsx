"use client";

import { useMemo, type ReactNode } from "react";
import {
  FaAndroid,
  FaApple,
  FaChrome,
  FaEdge,
  FaFacebook,
  FaFirefoxBrowser,
  FaGithub,
  FaGoogle,
  FaLinkedin,
  FaLinux,
  FaSafari,
  FaWhatsapp,
  FaWindows,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import {
  FiExternalLink,
  FiGlobe,
  FiLink2,
  FiMapPin,
  FiMonitor,
  FiSmartphone,
  FiTablet,
} from "react-icons/fi";
import AnalyticsBreakdownCard, {
  type BreakdownRow,
} from "@/components/dashboard/analytics/AnalyticsBreakdownCard";
import type { ShortUrlItem, VisitEntry } from "@/types/url";

export type FlattenedVisit = VisitEntry & {
  urlItem: ShortUrlItem;
  timestampMs: number;
  country?: string;
  city?: string;
  continent?: string;
};

const SOURCE_MAP: Record<string, { label: string; icon: ReactNode }> = {
  "github.com": {
    label: "GitHub",
    icon: <FaGithub className="text-gray-900 shrink-0" size={13} />,
  },
  "linkedin.com": {
    label: "LinkedIn",
    icon: <FaLinkedin className="text-blue-600 shrink-0" size={13} />,
  },
  "x.com": {
    label: "X (Twitter)",
    icon: <FaXTwitter className="text-gray-900 shrink-0" size={13} />,
  },
  "twitter.com": {
    label: "X (Twitter)",
    icon: <FaXTwitter className="text-gray-900 shrink-0" size={13} />,
  },
  "google.com": {
    label: "Google",
    icon: <FaGoogle className="text-amber-600 shrink-0" size={13} />,
  },
  "facebook.com": {
    label: "Facebook",
    icon: <FaFacebook className="text-blue-700 shrink-0" size={13} />,
  },
  "whatsapp.com": {
    label: "WhatsApp",
    icon: <FaWhatsapp className="text-green-600 shrink-0" size={13} />,
  },
  "web.whatsapp.com": {
    label: "WhatsApp",
    icon: <FaWhatsapp className="text-green-600 shrink-0" size={13} />,
  },
};

function parseReferer(referer?: string): { label: string; icon: ReactNode } {
  if (!referer) {
    return {
      label: "Direct",
      icon: <FiGlobe className="text-gray-500 shrink-0" size={13} />,
    };
  }
  try {
    const hostname = new URL(referer).hostname
      .replace(/^www\./, "")
      .toLowerCase();
    return (
      SOURCE_MAP[hostname] || {
        label: hostname,
        icon: <FiGlobe className="text-gray-500 shrink-0" size={13} />,
      }
    );
  } catch {
    return {
      label: "Unknown",
      icon: <FiGlobe className="text-gray-500 shrink-0" size={13} />,
    };
  }
}

function parseDevice(userAgent = ""): { label: string; icon: ReactNode } {
  const lower = userAgent.toLowerCase();
  if (!lower) {
    return {
      label: "Unknown",
      icon: <FiMonitor className="text-gray-400 shrink-0" size={13} />,
    };
  }
  if (/ipad|tablet|playbook|silk|(android(?!.*mobi))/i.test(lower)) {
    return {
      label: "Tablet",
      icon: <FiTablet className="text-blue-600 shrink-0" size={13} />,
    };
  }
  if (/mobi|iphone|ipod|android|blackberry|iemobile|opera mini/i.test(lower)) {
    return {
      label: "Mobile",
      icon: <FiSmartphone className="text-blue-600 shrink-0" size={13} />,
    };
  }
  return {
    label: "Desktop",
    icon: <FiMonitor className="text-sky-600 shrink-0" size={13} />,
  };
}

function parseBrowser(userAgent = ""): { label: string; icon: ReactNode } {
  const lower = userAgent.toLowerCase();
  if (lower.includes("edg")) {
    return {
      label: "Edge",
      icon: <FaEdge className="text-cyan-600 shrink-0" size={13} />,
    };
  }
  if (lower.includes("chrome") && !lower.includes("edg")) {
    return {
      label: "Chrome",
      icon: <FaChrome className="text-blue-500 shrink-0" size={13} />,
    };
  }
  if (lower.includes("firefox")) {
    return {
      label: "Firefox",
      icon: <FaFirefoxBrowser className="text-orange-500 shrink-0" size={13} />,
    };
  }
  if (lower.includes("safari") && !lower.includes("chrome")) {
    return {
      label: "Safari",
      icon: <FaSafari className="text-blue-600 shrink-0" size={13} />,
    };
  }
  return {
    label: "Other",
    icon: <FiGlobe className="text-gray-500 shrink-0" size={13} />,
  };
}

function parseOS(userAgent = ""): { label: string; icon: ReactNode } {
  const lower = userAgent.toLowerCase();
  if (lower.includes("iphone") || lower.includes("ipad") || lower.includes("ios")) {
    return {
      label: "iOS",
      icon: <FaApple className="text-gray-800 shrink-0" size={13} />,
    };
  }
  if (lower.includes("android")) {
    return {
      label: "Android",
      icon: <FaAndroid className="text-emerald-600 shrink-0" size={13} />,
    };
  }
  if (lower.includes("windows")) {
    return {
      label: "Windows",
      icon: <FaWindows className="text-blue-600 shrink-0" size={13} />,
    };
  }
  if (lower.includes("mac os") || lower.includes("macintosh")) {
    return {
      label: "macOS",
      icon: <FaApple className="text-gray-800 shrink-0" size={13} />,
    };
  }
  if (lower.includes("linux")) {
    return {
      label: "Linux",
      icon: <FaLinux className="text-gray-800 shrink-0" size={13} />,
    };
  }
  return {
    label: "Other",
    icon: <FiMonitor className="text-gray-500 shrink-0" size={13} />,
  };
}

function aggregateCounts(
  visits: FlattenedVisit[],
  extractor: (visit: FlattenedVisit) => { key: string; label: string; icon: ReactNode }
): BreakdownRow[] {
  const map = new Map<string, BreakdownRow>();
  for (const visit of visits) {
    const { key, label, icon } = extractor(visit);
    const existing = map.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(key, { id: key, label, count: 1, icon });
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}

function getHostname(rawUrl: string): string {
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, "");
  } catch {
    return rawUrl;
  }
}

type AnalyticsBreakdownGridProps = {
  scopedUrls: ShortUrlItem[];
  filteredVisits: FlattenedVisit[];
  cleanBase: string;
  onViewAnalytics: (url: ShortUrlItem) => void;
};

export default function AnalyticsBreakdownGrid({
  scopedUrls,
  filteredVisits,
  cleanBase,
  onViewAnalytics,
}: AnalyticsBreakdownGridProps) {
  const linkRows = useMemo<BreakdownRow[]>(() => {
    const counts = new Map<string, number>();
    for (const v of filteredVisits) {
      counts.set(v.urlItem._id, (counts.get(v.urlItem._id) || 0) + 1);
    }
    return scopedUrls
      .map((urlItem) => ({
        id: urlItem._id,
        label: `${cleanBase}/${urlItem.shortId}`,
        count: counts.get(urlItem._id) || 0,
        icon: <FiLink2 className="text-amber-700 shrink-0" size={13} />,
        onClick: () => onViewAnalytics(urlItem),
      }))
      .filter((row) => row.count > 0 || scopedUrls.length <= 5)
      .sort((a, b) => b.count - a.count);
  }, [filteredVisits, scopedUrls, cleanBase, onViewAnalytics]);

  const destinationRows = useMemo<BreakdownRow[]>(() => {
    const counts = new Map<string, { urlItem: ShortUrlItem; count: number }>();
    for (const v of filteredVisits) {
      const prev = counts.get(v.urlItem.redirectUrl);
      if (prev) {
        prev.count += 1;
      } else {
        counts.set(v.urlItem.redirectUrl, { urlItem: v.urlItem, count: 1 });
      }
    }
    return Array.from(counts.entries())
      .map(([dest, entry]) => ({
        id: dest,
        label: dest.replace(/^https?:\/\//, ""),
        count: entry.count,
        icon: <FiExternalLink className="text-amber-700 shrink-0" size={13} />,
        onClick: () => onViewAnalytics(entry.urlItem),
      }))
      .sort((a, b) => b.count - a.count);
  }, [filteredVisits, onViewAnalytics]);

  const countryRows = useMemo(
    () =>
      aggregateCounts(
        filteredVisits.filter((v) => Boolean(v.country?.trim())),
        (v) => {
          const val = v.country!.trim();
          return {
            key: val,
            label: val,
            icon: <FiGlobe className="text-emerald-700 shrink-0" size={13} />,
          };
        }
      ),
    [filteredVisits]
  );

  const cityRows = useMemo(
    () =>
      aggregateCounts(
        filteredVisits.filter((v) => Boolean(v.city?.trim())),
        (v) => {
          const val = v.city!.trim();
          return {
            key: val,
            label: val,
            icon: <FiMapPin className="text-emerald-700 shrink-0" size={13} />,
          };
        }
      ),
    [filteredVisits]
  );

  const continentRows = useMemo(
    () =>
      aggregateCounts(
        filteredVisits.filter((v) => Boolean(v.continent?.trim())),
        (v) => {
          const val = v.continent!.trim();
          return {
            key: val,
            label: val,
            icon: <FiGlobe className="text-emerald-700 shrink-0" size={13} />,
          };
        }
      ),
    [filteredVisits]
  );

  const deviceRows = useMemo(
    () =>
      aggregateCounts(filteredVisits, (v) => {
        const parsed = parseDevice(v.userAgent);
        return { key: parsed.label, ...parsed };
      }),
    [filteredVisits]
  );

  const browserRows = useMemo(
    () =>
      aggregateCounts(filteredVisits, (v) => {
        const parsed = parseBrowser(v.userAgent);
        return { key: parsed.label, ...parsed };
      }),
    [filteredVisits]
  );

  const osRows = useMemo(
    () =>
      aggregateCounts(filteredVisits, (v) => {
        const parsed = parseOS(v.userAgent);
        return { key: parsed.label, ...parsed };
      }),
    [filteredVisits]
  );

  const refererRows = useMemo(
    () =>
      aggregateCounts(filteredVisits, (v) => {
        const parsed = parseReferer(v.referer);
        return { key: parsed.label, ...parsed };
      }),
    [filteredVisits]
  );

  const domainRows = useMemo(
    () =>
      aggregateCounts(filteredVisits, (v) => {
        const host = getHostname(v.urlItem.redirectUrl);
        return {
          key: host,
          label: host,
          icon: <FiGlobe className="text-rose-600 shrink-0" size={13} />,
        };
      }),
    [filteredVisits]
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <AnalyticsBreakdownCard
        barColorClass="bg-orange-100/70"
        tabs={[
          {
            id: "short-links",
            label: "Short Links",
            columnLabel: "Link",
            rows: linkRows,
            emptyText: "No link clicks recorded yet.",
          },
          {
            id: "destination-urls",
            label: "Destination URLs",
            columnLabel: "Destination",
            rows: destinationRows,
            emptyText: "No destination clicks recorded yet.",
          },
        ]}
      />

      <AnalyticsBreakdownCard
        barColorClass="bg-emerald-100/65"
        tabs={[
          {
            id: "countries",
            label: "Countries",
            columnLabel: "Country",
            rows: countryRows,
            emptyText: "No country data recorded yet.",
          },
          {
            id: "cities",
            label: "Cities",
            columnLabel: "City",
            rows: cityRows,
            emptyText: "No city data recorded yet.",
          },
          {
            id: "continents",
            label: "Continents",
            columnLabel: "Continent",
            rows: continentRows,
            emptyText: "No continent data recorded yet.",
          },
        ]}
      />

      <AnalyticsBreakdownCard
        barColorClass="bg-blue-100/65"
        tabs={[
          {
            id: "devices",
            label: "Devices",
            columnLabel: "Device",
            rows: deviceRows,
            emptyText: "No device data recorded yet.",
          },
          {
            id: "browsers",
            label: "Browsers",
            columnLabel: "Browser",
            rows: browserRows,
            emptyText: "No browser data recorded yet.",
          },
          {
            id: "os",
            label: "OS",
            columnLabel: "Operating System",
            rows: osRows,
            emptyText: "No OS data recorded yet.",
          },
        ]}
      />

      <AnalyticsBreakdownCard
        barColorClass="bg-rose-100/65"
        tabs={[
          {
            id: "referrers",
            label: "Referrers",
            columnLabel: "Source",
            rows: refererRows,
            emptyText: "No referrer data recorded yet.",
          },
          {
            id: "domains",
            label: "Target Domains",
            columnLabel: "Domain",
            rows: domainRows,
            emptyText: "No target domain clicks recorded yet.",
          },
        ]}
      />
    </div>
  );
}
