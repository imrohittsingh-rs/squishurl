"use client";

import { useMemo, useState } from "react";
import AnalyticsToolbar, {
  TIME_RANGE_OPTIONS,
  type TimeRange,
} from "@/components/dashboard/analytics/AnalyticsToolbar";
import AnalyticsOverviewCard from "@/components/dashboard/analytics/AnalyticsOverviewCard";
import AnalyticsBreakdownGrid from "@/components/dashboard/analytics/AnalyticsBreakdownGrid";
import {
  matchesAnalyticsFilters,
  stripProtocol,
  type AnalyticsFilters,
  type FilterKey,
  type FlattenedVisit,
} from "@/components/dashboard/analytics/analyticsFilters";
import {
  buildChartBuckets,
  exportAnalyticsCsv,
  getRangeCutoffMs,
} from "@/components/dashboard/analytics/analyticsMetrics";
import type { ShortUrlItem } from "@/types/url";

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

  const rangeCutoffMs = useMemo(
    () => getRangeCutoffMs(timeRange, referenceNow),
    [timeRange, referenceNow]
  );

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
        onExportCsv={() => exportAnalyticsCsv(filteredVisits, cleanBase)}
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
