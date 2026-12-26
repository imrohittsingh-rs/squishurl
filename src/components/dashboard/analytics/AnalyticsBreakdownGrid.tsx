"use client";

import { useMemo } from "react";
import AnalyticsBreakdownCard, {
  type BreakdownRow,
} from "@/components/dashboard/analytics/AnalyticsBreakdownCard";
import {
  getHostname,
  getVisitFilterValue,
  stripProtocol,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import {
  getFilterOptionIcon,
  ShortLinkIcon,
  SiteFavicon,
} from "@/components/dashboard/analytics/analyticsIcons";
import type { ShortUrlItem } from "@/types/url";

function buildCategoryRows(
  visits: FlattenedVisit[],
  key: FilterKey
): BreakdownRow[] {
  const counts = new Map<string, number>();
  for (const visit of visits) {
    const value = getVisitFilterValue(visit, key);
    if (!value) continue;
    counts.set(value, (counts.get(value) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([value, count]) => ({
      id: value,
      label: value,
      count,
      icon: getFilterOptionIcon(key, value),
    }))
    .sort((a, b) => b.count - a.count);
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
        icon: <ShortLinkIcon />,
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
        label: stripProtocol(dest),
        count: entry.count,
        icon: getFilterOptionIcon("destination", dest),
        onClick: () => onViewAnalytics(entry.urlItem),
      }))
      .sort((a, b) => b.count - a.count);
  }, [filteredVisits, onViewAnalytics]);

  const countryRows = useMemo(() => buildCategoryRows(filteredVisits, "country"), [filteredVisits]);
  const cityRows = useMemo(() => buildCategoryRows(filteredVisits, "city"), [filteredVisits]);
  const continentRows = useMemo(() => buildCategoryRows(filteredVisits, "continent"), [filteredVisits]);
  const deviceRows = useMemo(() => buildCategoryRows(filteredVisits, "device"), [filteredVisits]);
  const browserRows = useMemo(() => buildCategoryRows(filteredVisits, "browser"), [filteredVisits]);
  const osRows = useMemo(() => buildCategoryRows(filteredVisits, "os"), [filteredVisits]);
  const refererRows = useMemo(() => buildCategoryRows(filteredVisits, "referrer"), [filteredVisits]);

  const domainRows = useMemo<BreakdownRow[]>(() => {
    const counts = new Map<string, { hostname: string; count: number }>();
    for (const v of filteredVisits) {
      const hostname = getHostname(v.urlItem.redirectUrl);
      const key = hostname || v.urlItem.redirectUrl;
      const prev = counts.get(key);
      if (prev) {
        prev.count += 1;
      } else {
        counts.set(key, { hostname, count: 1 });
      }
    }
    return Array.from(counts.entries())
      .map(([key, entry]) => ({
        id: key,
        label: key,
        count: entry.count,
        icon: <SiteFavicon hostname={entry.hostname} />,
      }))
      .sort((a, b) => b.count - a.count);
  }, [filteredVisits]);

  const cards = [
    {
      key: "links",
      barColor: "#ffedd5",
      tabs: [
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
      ],
    },
    {
      key: "geo",
      barColor: "#dcfce7",
      tabs: [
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
      ],
    },
    {
      key: "tech",
      barColor: "#dbeafe",
      tabs: [
        {
          id: "devices",
          label: "Devices",
          columnLabel: "Devices",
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
      ],
    },
    {
      key: "sources",
      barColor: "#ffe4e6",
      tabs: [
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
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cards.map((card) => (
        <AnalyticsBreakdownCard
          key={card.key}
          barColor={card.barColor}
          tabs={card.tabs}
        />
      ))}
    </div>
  );
}
