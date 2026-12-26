import type { ChartBucket } from "@/components/dashboard/analytics/AnalyticsOverviewCard";
import type { TimeRange } from "@/components/dashboard/analytics/AnalyticsToolbar";
import type { FlattenedVisit } from "@/components/dashboard/analytics/analyticsFilters";

export const HOUR_MS = 60 * 60 * 1000;
export const DAY_MS = 24 * HOUR_MS;

export function getRangeCutoffMs(
  timeRange: TimeRange,
  referenceNow: number
): number {
  if (timeRange === "24h") return referenceNow - DAY_MS;
  if (timeRange === "7d") return referenceNow - 7 * DAY_MS;
  if (timeRange === "30d") return referenceNow - 30 * DAY_MS;
  return 0;
}

export function buildChartBuckets(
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

export function exportAnalyticsCsv(
  visits: FlattenedVisit[],
  cleanBase: string
): void {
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
    ...visits.map((v) =>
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
}
