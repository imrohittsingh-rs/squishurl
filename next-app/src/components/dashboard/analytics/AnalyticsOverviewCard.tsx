"use client";

import { useState } from "react";
import { FiBarChart2, FiTrendingUp } from "react-icons/fi";

export type ChartBucket = {
  label: string;
  fullLabel: string;
  count: number;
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
};

export default function AnalyticsOverviewCard({
  clicksCount,
  uniqueVisitorCount,
  thirdMetricLabel,
  thirdMetricValue,
  visitsCountInRange,
  activeRangeLabel,
  chartBuckets,
}: AnalyticsOverviewCardProps) {
  const [chartType, setChartType] = useState<ChartType>("line");
  const [hoveredBucketIdx, setHoveredBucketIdx] = useState<number | null>(null);

  const chartWidth = 820;
  const chartHeight = 260;
  const padLeft = 36;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 32;
  const plotWidth = chartWidth - padLeft - padRight;
  const plotHeight = chartHeight - padTop - padBottom;

  const maxBucketValue = Math.max(4, ...chartBuckets.map((b) => b.count));
  const yStep = Math.max(1, Math.ceil(maxBucketValue / 4));
  const yMax = yStep * 4;
  const yTicks = [0, yStep, yStep * 2, yStep * 3, yMax];

  const getPointX = (index: number) => {
    if (chartBuckets.length <= 1) return padLeft + plotWidth / 2;
    return padLeft + (index / (chartBuckets.length - 1)) * plotWidth;
  };
  const getPointY = (val: number) =>
    padTop + plotHeight - (val / yMax) * plotHeight;

  const points = chartBuckets.map((bucket, idx) => ({
    ...bucket,
    idx,
    x: getPointX(idx),
    y: getPointY(bucket.count),
  }));

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${
          padTop + plotHeight
        } L ${points[0].x} ${padTop + plotHeight} Z`
      : "";

  const labelInterval = Math.max(1, Math.ceil(chartBuckets.length / 6));

  return (
    <div className="bg-white border border-gray-200/80 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-gray-200/80 border-b border-gray-200/80">
        <div className="px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <span className="w-2 h-2 rounded-[2px] bg-blue-500 shrink-0" />
            <span>Clicks</span>
          </div>
          <p className="text-2xl font-semibold text-gray-950 mt-1.5 font-mono">
            {clicksCount}
          </p>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <span className="w-2 h-2 rounded-[2px] bg-violet-400 shrink-0" />
            <span>Unique IPs</span>
          </div>
          <p className="text-2xl font-semibold text-gray-950 mt-1.5 font-mono">
            {uniqueVisitorCount}
          </p>
        </div>

        <div className="px-5 py-4">
          <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
            <span className="w-2 h-2 rounded-[2px] bg-emerald-400 shrink-0" />
            <span>{thirdMetricLabel}</span>
          </div>
          <p className="text-2xl font-semibold text-gray-950 mt-1.5 font-mono">
            {thirdMetricValue}
          </p>
        </div>
      </div>

      <div className="p-4 sm:p-5 relative">
        <div className="flex items-center justify-between mb-2">
          <div className="text-xs text-gray-400 h-5 flex items-center">
            {hoveredBucketIdx !== null && points[hoveredBucketIdx] ? (
              <span className="text-gray-700 font-medium">
                {points[hoveredBucketIdx].fullLabel}:{" "}
                <span className="font-mono text-blue-600">
                  {points[hoveredBucketIdx].count} clicks
                </span>
              </span>
            ) : (
              <span>
                {visitsCountInRange === 0
                  ? "No clicks recorded in this range"
                  : `${visitsCountInRange} click${
                      visitsCountInRange === 1 ? "" : "s"
                    } in ${activeRangeLabel.toLowerCase()}`}
              </span>
            )}
          </div>

          <div className="inline-flex items-center border border-gray-200/90 rounded-lg bg-white overflow-hidden">
            <button
              type="button"
              aria-label="Line chart"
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

        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-[240px] min-w-[540px] select-none"
            role="img"
            aria-label="Click activity chart"
          >
            <defs>
              <linearGradient id="clicksArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {yTicks.map((tick) => {
              const y = getPointY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={chartWidth - padRight}
                    y2={y}
                    stroke="#f1f5f9"
                    strokeDasharray={tick === 0 ? undefined : "3 3"}
                    strokeWidth="1"
                  />
                  <text
                    x={padLeft - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-gray-400 text-[10px] font-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {chartType === "line" ? (
              <>
                {areaPath && <path d={areaPath} fill="url(#clicksArea)" />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}
                {points.map((pt) => {
                  const isHovered = hoveredBucketIdx === pt.idx;
                  const showDot = pt.count > 0 || isHovered;
                  return (
                    <g key={pt.idx}>
                      {isHovered && (
                        <line
                          x1={pt.x}
                          y1={padTop}
                          x2={pt.x}
                          y2={padTop + plotHeight}
                          stroke="#e2e8f0"
                          strokeDasharray="3 3"
                        />
                      )}
                      {showDot && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isHovered ? 4.5 : 3}
                          fill="#3b82f6"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                      )}
                      <rect
                        x={pt.x - plotWidth / Math.max(chartBuckets.length * 2, 2)}
                        y={padTop}
                        width={plotWidth / Math.max(chartBuckets.length, 1)}
                        height={plotHeight}
                        fill="transparent"
                        onMouseEnter={() => setHoveredBucketIdx(pt.idx)}
                        onMouseLeave={() => setHoveredBucketIdx(null)}
                      />
                    </g>
                  );
                })}
              </>
            ) : (
              points.map((pt) => {
                const barW = Math.max(
                  8,
                  Math.min(28, (plotWidth / Math.max(chartBuckets.length, 1)) * 0.58)
                );
                const barH = Math.max(0, padTop + plotHeight - pt.y);
                const isHovered = hoveredBucketIdx === pt.idx;
                return (
                  <g
                    key={pt.idx}
                    onMouseEnter={() => setHoveredBucketIdx(pt.idx)}
                    onMouseLeave={() => setHoveredBucketIdx(null)}
                  >
                    <rect
                      x={pt.x - barW / 2}
                      y={pt.y}
                      width={barW}
                      height={barH}
                      rx="3"
                      fill={isHovered ? "#2563eb" : "#3b82f6"}
                      fillOpacity={pt.count === 0 ? 0.12 : 0.85}
                    />
                  </g>
                );
              })
            )}

            {points.map((pt, idx) => {
              const isLast = idx === points.length - 1;
              const isTooCloseToLast =
                !isLast &&
                points.length - 1 - idx <
                  Math.max(2, Math.floor(labelInterval / 2));
              if ((idx % labelInterval !== 0 || isTooCloseToLast) && !isLast) {
                return null;
              }
              return (
                <text
                  key={`label-${pt.idx}`}
                  x={pt.x}
                  y={chartHeight - 10}
                  textAnchor="middle"
                  className="fill-gray-400 text-[10px]"
                >
                  {pt.label}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
