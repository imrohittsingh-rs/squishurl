"use client";

import AnalyticsOverviewCard, {
  type ChartBucket,
} from "@/components/dashboard/analytics/AnalyticsOverviewCard";

const PREVIEW_LINK_COUNT = 14;

const PREVIEW_BUCKETS: ChartBucket[] = [
  { label: "Nov 27", fullLabel: "Fri, Nov 27", count: 21, uniqueIps: 16 },
  { label: "Nov 28", fullLabel: "Sat, Nov 28", count: 28, uniqueIps: 21 },
  { label: "Nov 29", fullLabel: "Sun, Nov 29", count: 32, uniqueIps: 24 },
  { label: "Nov 30", fullLabel: "Mon, Nov 30", count: 29, uniqueIps: 22 },
  { label: "Dec 1", fullLabel: "Tue, Dec 1", count: 35, uniqueIps: 26 },
  { label: "Dec 2", fullLabel: "Wed, Dec 2", count: 39, uniqueIps: 29 },
  { label: "Dec 3", fullLabel: "Thu, Dec 3", count: 42, uniqueIps: 31 },
  { label: "Dec 4", fullLabel: "Fri, Dec 4", count: 31, uniqueIps: 23 },
  { label: "Dec 5", fullLabel: "Sat, Dec 5", count: 27, uniqueIps: 20 },
  { label: "Dec 6", fullLabel: "Sun, Dec 6", count: 34, uniqueIps: 25 },
  { label: "Dec 7", fullLabel: "Mon, Dec 7", count: 38, uniqueIps: 28 },
  { label: "Dec 8", fullLabel: "Tue, Dec 8", count: 45, uniqueIps: 33 },
  { label: "Dec 9", fullLabel: "Wed, Dec 9", count: 41, uniqueIps: 30 },
  { label: "Dec 10", fullLabel: "Thu, Dec 10", count: 36, uniqueIps: 27 },
  { label: "Dec 11", fullLabel: "Fri, Dec 11", count: 30, uniqueIps: 22 },
  { label: "Dec 12", fullLabel: "Sat, Dec 12", count: 44, uniqueIps: 32 },
  { label: "Dec 13", fullLabel: "Sun, Dec 13", count: 49, uniqueIps: 36 },
  { label: "Dec 14", fullLabel: "Mon, Dec 14", count: 37, uniqueIps: 28 },
  { label: "Dec 15", fullLabel: "Tue, Dec 15", count: 35, uniqueIps: 26 },
  { label: "Dec 16", fullLabel: "Wed, Dec 16", count: 40, uniqueIps: 30 },
  { label: "Dec 17", fullLabel: "Thu, Dec 17", count: 47, uniqueIps: 35 },
  { label: "Dec 18", fullLabel: "Fri, Dec 18", count: 52, uniqueIps: 38 },
  { label: "Dec 19", fullLabel: "Sat, Dec 19", count: 56, uniqueIps: 41 },
  { label: "Dec 20", fullLabel: "Sun, Dec 20", count: 48, uniqueIps: 35 },
  { label: "Dec 21", fullLabel: "Mon, Dec 21", count: 43, uniqueIps: 32 },
  { label: "Dec 22", fullLabel: "Tue, Dec 22", count: 25, uniqueIps: 19 },
  { label: "Dec 23", fullLabel: "Wed, Dec 23", count: 51, uniqueIps: 37 },
  { label: "Dec 24", fullLabel: "Thu, Dec 24", count: 30, uniqueIps: 22 },
  { label: "Dec 25", fullLabel: "Fri, Dec 25", count: 30, uniqueIps: 23 },
  { label: "Dec 26", fullLabel: "Sat, Dec 26", count: 30, uniqueIps: 22 },
];

const PREVIEW_TOTAL_CLICKS = PREVIEW_BUCKETS.reduce(
  (sum, bucket) => sum + bucket.count,
  0,
);

const PREVIEW_UNIQUE_IPS = PREVIEW_BUCKETS.reduce(
  (sum, bucket) => sum + bucket.uniqueIps,
  0,
);

const PREVIEW_AVG_CLICKS = (PREVIEW_TOTAL_CLICKS / PREVIEW_LINK_COUNT).toFixed(
  1,
);

export default function AnalyticsPreviewChart() {
  return (
    <section aria-label="Analytics dashboard preview" className="mt-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium text-gray-950 tracking-tight leading-[1.15] mb-3">
          Track every click clearly
        </h2>
        <p className="text-gray-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Monitor clicks, unique IPs, and average performance per link with
          interactive area and bar charts.
        </p>
      </div>

      <div className="rounded-3xl border border-gray-200/80 bg-gray-50/70 p-2 sm:p-3 shadow-[0_14px_40px_rgba(17,24,39,0.06)]">
        <div className="flex items-center justify-between gap-3 px-2.5 pt-1 pb-2.5">
          <span className="text-xs font-medium text-gray-600">
            Dashboard Analytics Preview
          </span>
          <span className="text-[11px] font-medium text-gray-400">
            Sample data
          </span>
        </div>

        <AnalyticsOverviewCard
          clicksCount={PREVIEW_TOTAL_CLICKS}
          uniqueVisitorCount={PREVIEW_UNIQUE_IPS}
          thirdMetricLabel="Avg Clicks / Link"
          thirdMetricValue={PREVIEW_AVG_CLICKS}
          visitsCountInRange={PREVIEW_TOTAL_CLICKS}
          activeRangeLabel="Last 30 days"
          chartBuckets={PREVIEW_BUCKETS}
          chartHeightClassName="h-[340px] sm:h-[500px]"
        />
      </div>
    </section>
  );
}
