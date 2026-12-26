"use client";

import { useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { FiBarChart2, FiTrendingUp } from "react-icons/fi";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type ChartBucket = {
  label: string;
  fullLabel: string;
  count: number;
  uniqueIps: number;
};

type ChartType = "line" | "bar";

type AnalyticsOverviewCardProps = {
  clicksCount: number;
  uniqueVisitorCount: number;
  thirdMetricLabel: string;
  thirdMetricValue: string | number;
  visitsCountInRange: number;
  activeRangeLabel: string;
  chartBuckets: ChartBucket[];
  chartHeightClassName?: string;
};

type OverviewTooltipProps = {
  active?: boolean;
  payload?: Array<{ payload?: ChartBucket }>;
};

const CHART_MARGIN = { top: 10, right: 12, left: -12, bottom: 0 };

const GRID_PROPS = {
  vertical: false,
  stroke: "#f1f5f9",
  strokeDasharray: "3 3",
};

const X_AXIS_PROPS = {
  dataKey: "label",
  tickLine: false,
  axisLine: { stroke: "#e5e7eb" },
  tick: { fill: "#9ca3af", fontSize: 11 },
  minTickGap: 24,
  dy: 6,
};

function OverviewTooltip({ active, payload }: OverviewTooltipProps) {
  const bucket = payload?.[0]?.payload;
  if (!active || !bucket) return null;

  const items = [
    { label: "Clicks", value: bucket.count, dotClass: "bg-blue-600" },
    { label: "Unique IPs", value: bucket.uniqueIps, dotClass: "bg-slate-500" },
  ];

  return (
    <div className="bg-white border border-gray-200/90 rounded-xl shadow-md px-3 py-2 text-xs">
      <p className="font-medium text-gray-900 mb-1.5">{bucket.fullLabel}</p>
      <div className="space-y-1">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-5"
          >
            <span className="inline-flex items-center gap-1.5 text-gray-500">
              <span
                className={`w-2 h-2 rounded-[2px] shrink-0 ${item.dotClass}`}
              />
              {item.label}
            </span>
            <span className="font-mono font-semibold text-gray-900">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AnalyticsOverviewCard({
  clicksCount,
  uniqueVisitorCount,
  thirdMetricLabel,
  thirdMetricValue,
  visitsCountInRange,
  activeRangeLabel,
  chartBuckets,
  chartHeightClassName = "h-[250px]",
}: AnalyticsOverviewCardProps) {
  const [chartType, setChartType] = useState<ChartType>("line");
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(chartContainerRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const shouldDraw = Boolean(isInView || prefersReducedMotion);
  const animateSeries = !prefersReducedMotion;
  const yMax =
    Math.ceil(Math.max(4, ...chartBuckets.map((b) => b.count)) / 4) * 4;

  const kpis = [
    { label: "Clicks", value: clicksCount, dotClass: "bg-blue-600" },
    {
      label: "Unique IPs",
      value: uniqueVisitorCount,
      dotClass: "bg-slate-500",
    },
    {
      label: thirdMetricLabel,
      value: thirdMetricValue,
      dotClass: "bg-emerald-500",
    },
  ];

  const yAxisProps = {
    allowDecimals: false,
    domain: [0, yMax] as [number, number],
    tickLine: false,
    axisLine: false,
    tick: { fill: "#9ca3af", fontSize: 11, fontFamily: "monospace" },
    width: 44,
  };

  return (
    <div className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-200/80 border-b border-gray-200/80">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="px-5 py-4">
            <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
              <span
                className={`w-2 h-2 rounded-[2px] shrink-0 ${kpi.dotClass}`}
              />
              <span>{kpi.label}</span>
            </div>
            <p className="text-2xl font-semibold text-gray-950 mt-1.5 font-mono">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="text-xs text-gray-400">
            {visitsCountInRange === 0
              ? "No clicks recorded in this range"
              : `${visitsCountInRange} click${
                  visitsCountInRange === 1 ? "" : "s"
                } in ${activeRangeLabel.toLowerCase()}`}
          </div>

          <div className="inline-flex items-center border border-gray-200/90 rounded-lg bg-white overflow-hidden">
            <button
              type="button"
              aria-label="Area chart"
              aria-pressed={chartType === "line"}
              onClick={() => setChartType("line")}
              className={`p-1.5 transition-colors cursor-pointer ${
                chartType === "line"
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              <FiTrendingUp size={13} />
            </button>
            <button
              type="button"
              aria-label="Bar chart"
              aria-pressed={chartType === "bar"}
              onClick={() => setChartType("bar")}
              className={`p-1.5 border-l border-gray-200/90 transition-colors cursor-pointer ${
                chartType === "bar"
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-400 hover:text-gray-700"
              }`}
            >
              <FiBarChart2 size={13} />
            </button>
          </div>
        </div>

        <div
          ref={chartContainerRef}
          className={`w-full min-w-0 ${chartHeightClassName}`}
        >
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            {chartType === "line" ? (
              <AreaChart
                key={`area-${shouldDraw}`}
                data={chartBuckets}
                margin={CHART_MARGIN}
              >
                <defs>
                  <linearGradient
                    id="clicksAreaFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.16} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...GRID_PROPS} />
                <XAxis {...X_AXIS_PROPS} />
                <YAxis {...yAxisProps} />
                <Tooltip
                  content={<OverviewTooltip />}
                  cursor={{ stroke: "#cbd5e1", strokeDasharray: "3 3" }}
                />
                {shouldDraw && (
                  <>
                    <Area
                      type="linear"
                      dataKey="count"
                      name="Clicks"
                      stroke="#2563eb"
                      strokeWidth={2}
                      fill="url(#clicksAreaFill)"
                      activeDot={{
                        r: 4.5,
                        fill: "#2563eb",
                        stroke: "#ffffff",
                        strokeWidth: 2,
                      }}
                      isAnimationActive={animateSeries}
                      animationDuration={1100}
                      animationEasing="ease-out"
                    />
                    <Area
                      type="linear"
                      dataKey="uniqueIps"
                      name="Unique IPs"
                      stroke="#64748b"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      fill="none"
                      activeDot={{
                        r: 4,
                        fill: "#64748b",
                        stroke: "#ffffff",
                        strokeWidth: 1.5,
                      }}
                      isAnimationActive={animateSeries}
                      animationDuration={1100}
                      animationBegin={120}
                      animationEasing="ease-out"
                    />
                  </>
                )}
              </AreaChart>
            ) : (
              <BarChart
                key={`bar-${shouldDraw}`}
                data={chartBuckets}
                margin={CHART_MARGIN}
                barGap={3}
              >
                <CartesianGrid {...GRID_PROPS} />
                <XAxis {...X_AXIS_PROPS} />
                <YAxis {...yAxisProps} />
                <Tooltip
                  content={<OverviewTooltip />}
                  cursor={{ fill: "#f8fafc" }}
                />
                {shouldDraw && (
                  <>
                    <Bar
                      dataKey="count"
                      name="Clicks"
                      fill="#2563eb"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={26}
                      isAnimationActive={animateSeries}
                      animationDuration={750}
                      animationEasing="ease-out"
                    />
                    <Bar
                      dataKey="uniqueIps"
                      name="Unique IPs"
                      fill="#64748b"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={26}
                      isAnimationActive={animateSeries}
                      animationDuration={750}
                      animationBegin={100}
                      animationEasing="ease-out"
                    />
                  </>
                )}
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
