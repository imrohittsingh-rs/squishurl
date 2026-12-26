"use client";

import { useMemo, useState } from "react";
import AnalyticsToolbar, {
  TIME_RANGE_OPTIONS,
  type TimeRange,
} from "@/components/dashboard/analytics/AnalyticsToolbar";
import AnalyticsOverviewCard, {
  type ChartBucket,
} from "@/components/dashboard/analytics/AnalyticsOverviewCard";
import AnalyticsBreakdownGrid from "@/components/dashboard/analytics/AnalyticsBreakdownGrid";
import {
  matchesAnalyticsFilters,
  stripProtocol,
  type AnalyticsFilters,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import type { ShortUrlItem } from "@/types/url";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

function buildChartBuckets(
  visits: FlattenedVisit[],
  timeRange: TimeRange,
  referenceNow: number
): ChartBucket[] {
  const buckets: ChartBucket[] = [];
  const bucketIps: Set<string>[] = [];

  if (timeRange === "24h") {
    const startHour = new Date(referenceNow);
    startHour.setMinutes(0, 0, 0);
    startHour.setHours(startHour.getHours() - 23);

    for (let i = 0; i < 24; i++) {
      const slot = new Date(startHour.getTime() + i * HOUR_MS);
      const label = slot.toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      });
      buckets.push({ label, fullLabel: label, count: 0, uniqueIps: 0 });
      bucketIps.push(new Set<string>());
    }

    for (const v of visits) {
      const idx = Math.floor((v.timestampMs - startHour.getTime()) / HOUR_MS);
      if (idx >= 0 && idx < 24) {
        buckets[idx].count += 1;
        if (v.ip) bucketIps[idx].add(v.ip);
      }
    }
  } else {
    const days =
      timeRange === "7d"
        ? 7
        : timeRange === "30d"
          ? 30
          : visits.length === 0
            ? 7
            : Math.min(
                Math.max(
                  Math.ceil((referenceNow - visits[0].timestampMs) / DAY_MS) + 1,
                  7
                ),
                30
              );

    const startDay = new Date(referenceNow);
    startDay.setHours(0, 0, 0, 0);
    startDay.setDate(startDay.getDate() - (days - 1));

    for (let i = 0; i < days; i++) {
      const day = new Date(startDay.getTime() + i * DAY_MS);
      buckets.push({
        label: day.toLocaleDateString([], { month: "short", day: "numeric" }),
        fullLabel: day.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        count: 0,
        uniqueIps: 0,
      });
      bucketIps.push(new Set<string>());
    }

    for (const v of visits) {
      const vDay = new Date(v.timestampMs);
      vDay.setHours(0, 0, 0, 0);
      const idx = Math.round((vDay.getTime() - startDay.getTime()) / DAY_MS);
      if (idx >= 0 && idx < buckets.length) {
        buckets[idx].count += 1;
        if (v.ip) bucketIps[idx].add(v.ip);
      }
    }
  }

  return buckets.map((bucket, idx) => ({
    ...bucket,
    uniqueIps: bucketIps[idx].size,
  }));
}

type DashboardAnalyticsSectionProps = {
  urls: ShortUrlItem[];
  baseUrl: string;
  totalLinks: number;
  totalClicks: number;
  averageClicks: string;
  onViewAnalytics: (url: ShortUrlItem) => void;
};

export default function DashboardAnalyticsSection({
  urls,
  baseUrl,
  totalLinks,
  totalClicks,
  averageClicks,
  onViewAnalytics,
}: DashboardAnalyticsSectionProps) {
  const [filters, setFilters] = useState<AnalyticsFilters>({});
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [referenceNow] = useState(() => Date.now());

  const cleanBase = stripProtocol(baseUrl);
  const hasActiveFilters = Object.values(filters).some(Boolean);

  const handleSetFilter = (key: FilterKey, value?: string) => {
    setFilters((prev) => {
      if (!value) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: value };
    });
  };

  const scopedUrls = useMemo(
    () =>
      urls.filter((item) => {
        if (filters.link && item._id !== filters.link) return false;
        if (filters.destination && item.redirectUrl !== filters.destination) {
          return false;
        }
        return true;
      }),
    [urls, filters.link, filters.destination]
  );

  const rangeCutoffMs = useMemo(() => {
    if (timeRange === "24h") return referenceNow - DAY_MS;
    if (timeRange === "7d") return referenceNow - 7 * DAY_MS;
    if (timeRange === "30d") return referenceNow - 30 * DAY_MS;
    return 0;
  }, [timeRange, referenceNow]);

  const visitsInRange = useMemo<FlattenedVisit[]>(() => {
    const visits: FlattenedVisit[] = [];
    for (const urlItem of urls) {
      for (const visit of urlItem.visitedHistory || []) {
        const ts = new Date(visit.timestamp).getTime();
        if (Number.isNaN(ts)) continue;
        if (rangeCutoffMs > 0 && ts < rangeCutoffMs) continue;
        visits.push({ ...visit, urlItem, timestampMs: ts });
      }
    }
    return visits.sort((a, b) => a.timestampMs - b.timestampMs);
  }, [urls, rangeCutoffMs]);

  const filteredVisits = useMemo<FlattenedVisit[]>(
    () =>
      visitsInRange.filter((visit) => matchesAnalyticsFilters(visit, filters)),
    [visitsInRange, filters]
  );

  const chartBuckets = useMemo(
    () => buildChartBuckets(filteredVisits, timeRange, referenceNow),
    [filteredVisits, timeRange, referenceNow]
  );

  const uniqueVisitorCount = useMemo(() => {
    const ips = new Set<string>();
    for (const v of filteredVisits) {
      if (v.ip) ips.add(v.ip);
    }
    return ips.size;
  }, [filteredVisits]);

  const handleExportCsv = () => {
    const header = [
      "Short URL",
      "Destination URL",
      "Timestamp",
      "IP",
      "Country",
      "City",
      "Continent",
      "Referer",
      "User Agent",
    ];
    const lines = [
      header.join(","),
      ...filteredVisits.map((v) =>
        [
          `${cleanBase}/${v.urlItem.shortId}`,
          v.urlItem.redirectUrl,
          new Date(v.timestampMs).toISOString(),
          v.ip || "",
          v.country || "",
          v.city || "",
          v.continent || "",
          v.referer || "Direct",
          v.userAgent || "",
        ]
          .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "squishurl-analytics.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const activeRangeLabel =
    TIME_RANGE_OPTIONS.find((opt) => opt.value === timeRange)?.label ||
    "All time";

  const clicksCount =
    !hasActiveFilters && timeRange === "all"
      ? totalClicks
      : filteredVisits.length;

  return (
    <div className="space-y-4">
      <AnalyticsToolbar
        urls={urls}
        visitsInRange={visitsInRange}
        cleanBase={cleanBase}
        filters={filters}
        onSetFilter={handleSetFilter}
        timeRange={timeRange}
        onSelectTimeRange={setTimeRange}
        onExportCsv={handleExportCsv}
        onResetFilters={() => {
          setFilters({});
          setTimeRange("all");
        }}
      />

      <AnalyticsOverviewCard
        clicksCount={clicksCount}
        uniqueVisitorCount={uniqueVisitorCount}
        thirdMetricLabel={
          !hasActiveFilters ? "Avg Clicks / Link" : "Tracked Links"
        }
        thirdMetricValue={!hasActiveFilters ? averageClicks : totalLinks}
        visitsCountInRange={filteredVisits.length}
        activeRangeLabel={activeRangeLabel}
        chartBuckets={chartBuckets}
      />

      <AnalyticsBreakdownGrid
        scopedUrls={scopedUrls}
        filteredVisits={filteredVisits}
        cleanBase={cleanBase}
        onViewAnalytics={onViewAnalytics}
      />
    </div>
  );
}
