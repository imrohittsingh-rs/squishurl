"use client";

import { useState, type ReactNode } from "react";

export type BreakdownRow = {
  id: string;
  label: string;
  subLabel?: string;
  count: number;
  icon: ReactNode;
  onClick?: () => void;
};

export type BreakdownTab = {
  id: string;
  label: string;
  columnLabel: string;
  rows: BreakdownRow[];
  emptyText: string;
};

type AnalyticsBreakdownCardProps = {
  tabs: BreakdownTab[];
  barColorClass: string;
};

export default function AnalyticsBreakdownCard({
  tabs,
  barColorClass,
}: AnalyticsBreakdownCardProps) {
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id ?? "");
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];
  const maxCount = activeTab?.rows[0]?.count || 1;

  return (
    <div className="bg-white border border-gray-200/80 rounded-2xl p-4 flex flex-col min-h-[250px]">
      <div className="bg-gray-100/85 p-0.5 rounded-lg flex items-center gap-0.5">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={`flex-1 py-1.5 px-2.5 text-xs rounded-md transition-all cursor-pointer truncate ${
                isActive
                  ? "bg-white text-gray-950 font-medium shadow-2xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium text-gray-400 mt-3.5 mb-2 px-1">
        <span>{activeTab.columnLabel}</span>
        <span>Clicks</span>
      </div>

      {activeTab.rows.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs text-gray-400 py-10 text-center">
          {activeTab.emptyText}
        </div>
      ) : (
        <div className="space-y-1.5 overflow-y-auto max-h-[210px] pr-0.5">
          {activeTab.rows.map((row) => {
            const widthPct = Math.max(4, Math.round((row.count / maxCount) * 100));
            const Tag = row.onClick ? "button" : "div";
            return (
              <Tag
                key={row.id}
                {...(row.onClick ? { type: "button" as const, onClick: row.onClick } : {})}
                className={`relative w-full overflow-hidden rounded-lg px-2.5 py-2 flex items-center justify-between gap-3 text-xs text-left ${
                  row.onClick
                    ? "cursor-pointer hover:ring-1 hover:ring-gray-200 transition-shadow"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 rounded-lg transition-all duration-300 ${barColorClass}`}
                  style={{ width: `${widthPct}%` }}
                />
                <span className="relative z-10 flex items-center gap-2 min-w-0">
                  {row.icon}
                  <span className="truncate font-medium text-gray-800">
                    {row.label}
                  </span>
                </span>
                <span className="relative z-10 font-mono font-medium text-gray-700 shrink-0">
                  {row.count}
                </span>
              </Tag>
            );
          })}
        </div>
      )}
    </div>
  );
}
