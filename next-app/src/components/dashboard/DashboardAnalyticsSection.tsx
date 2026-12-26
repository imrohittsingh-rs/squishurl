"use client";

import { useMemo, useState } from "react";
import AnalyticsToolbar, {
  TIME_RANGE_OPTIONS,
  type TimeRange,
} from "@/components/dashboard/analytics/AnalyticsToolbar";
import AnalyticsOverviewCard, {
  type ChartBucket,
} from "@/components/dashboard/analytics/AnalyticsOverviewCard";
import AnalyticsBreakdownGrid, {
  type FlattenedVisit,
} from "@/components/dashboard/analytics/AnalyticsBreakdownGrid";
import type { ShortUrlItem } from "@/types/url";

type DashboardAnalyticsSectionProps = {
  urls: ShortUrlItem[];
  baseUrl: string;
  totalLinks: number;
  totalClicks: number;
  averageClicks: string;
  mostPopular?: ShortUrlItem;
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
  const [selectedLinkId, setSelectedLinkId] = useState<string>("all");
  const [timeRange, setTimeRange] = useState<TimeRange>("all");
  const [referenceNow] = useState(() => Date.now());

  const cleanBase = baseUrl.replace(/^https?:\/\//, "");

  const scopedUrls = useMemo(
    () =>
      selectedLinkId === "all"
        ? urls
        : urls.filter((item) => item._id === selectedLinkId),
    [urls, selectedLinkId]
  );

  const rangeCutoffMs = useMemo(() => {
    if (timeRange === "24h") return referenceNow - 24 * 60 * 60 * 1000;
    if (timeRange === "7d") return referenceNow - 7 * 24 * 60 * 60 * 1000;
    if (timeRange === "30d") return referenceNow - 30 * 24 * 60 * 60 * 1000;
    return 0;
  }, [timeRange, referenceNow]);

  const filteredVisits = useMemo<FlattenedVisit[]>(() => {
    const visits: FlattenedVisit[] = [];
    for (const urlItem of scopedUrls) {
      for (const visit of urlItem.visitedHistory || []) {
        const ts = new Date(visit.timestamp).getTime();
        if (Number.isNaN(ts)) continue;
        if (rangeCutoffMs > 0 && ts < rangeCutoffMs) continue;
        visits.push({ ...visit, urlItem, timestampMs: ts });
      }
    }
    return visits.sort((a, b) => a.timestampMs - b.timestampMs);
  }, [scopedUrls, rangeCutoffMs]);

  const chartBuckets = useMemo<ChartBucket[]>(() => {
    const buckets: ChartBucket[] = [];

    if (timeRange === "24h") {
      const startHour = new Date(referenceNow);
      startHour.setMinutes(0, 0, 0);
      startHour.setHours(startHour.getHours() - 23);

      for (let i = 0; i < 24; i++) {
        const slot = new Date(startHour.getTime() + i * 60 * 60 * 1000);
        const label = slot.toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        });
        buckets.push({ label, fullLabel: label, count: 0 });
      }

      for (const v of filteredVisits) {
        const diffHours = Math.floor(
          (v.timestampMs - startHour.getTime()) / (60 * 60 * 1000)
        );
        if (diffHours >= 0 && diffHours < 24) {
          buckets[diffHours].count += 1;
        }
      }
      return buckets;
    }

    const days =
      timeRange === "7d"
        ? 7
        : timeRange === "30d"
          ? 30
          : (() => {
              if (filteredVisits.length === 0) return 7;
              const earliest = filteredVisits[0].timestampMs;
              const spanDays =
                Math.ceil((referenceNow - earliest) / (24 * 60 * 60 * 1000)) + 1;
              return Math.min(Math.max(spanDays, 7), 30);
            })();

    const startDay = new Date(referenceNow);
    startDay.setHours(0, 0, 0, 0);
    startDay.setDate(startDay.getDate() - (days - 1));

    for (let i = 0; i < days; i++) {
      const d = new Date(startDay.getTime() + i * 24 * 60 * 60 * 1000);
      const shortLabel = d.toLocaleDateString([], {
        month: "short",
        day: "numeric",
      });
      buckets.push({
        label: shortLabel,
        fullLabel: d.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        count: 0,
      });
    }

    for (const v of filteredVisits) {
      const vDay = new Date(v.timestampMs);
      vDay.setHours(0, 0, 0, 0);
      const idx = Math.round(
        (vDay.getTime() - startDay.getTime()) / (24 * 60 * 60 * 1000)
      );
      if (idx >= 0 && idx < buckets.length) {
        buckets[idx].count += 1;
      }
    }

    return buckets;
  }, [filteredVisits, timeRange, referenceNow]);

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
    selectedLinkId === "all" && timeRange === "all"
      ? totalClicks
      : filteredVisits.length;

  return (
    <div className="space-y-4">
      <AnalyticsToolbar
        urls={urls}
        cleanBase={cleanBase}
        selectedLinkId={selectedLinkId}
        onSelectLink={setSelectedLinkId}
        timeRange={timeRange}
        onSelectTimeRange={setTimeRange}
        onExportCsv={handleExportCsv}
        onResetFilters={() => {
          setSelectedLinkId("all");
          setTimeRange("all");
        }}
      />

      <AnalyticsOverviewCard
        clicksCount={clicksCount}
        uniqueVisitorCount={uniqueVisitorCount}
        thirdMetricLabel={
          selectedLinkId === "all" ? "Avg Clicks / Link" : "Tracked Links"
        }
        thirdMetricValue={selectedLinkId === "all" ? averageClicks : totalLinks}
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
