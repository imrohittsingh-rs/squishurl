"use client";

import { useEffect, useState } from "react";
import { HiOutlineCursorClick } from "react-icons/hi";
import { FaRegClock } from "react-icons/fa6";
import type { ShortUrlItem } from "@/types/url";

type UrlStatsProps = {
  url: ShortUrlItem;
  onExpire?: () => void;
};

export default function UrlStats({ url, onExpire }: UrlStatsProps) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    if (!url.expiresAt) return;

    const calculateTimeLeft = () => {
      const difference =
        new Date(url.expiresAt as string).getTime() - Date.now();
      if (difference <= 0) {
        setTimeLeft("Expired");
        onExpire?.();
        return false;
      }
      const hrs = Math.floor(difference / (1000 * 60 * 60));
      const mins = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const secs = Math.floor((difference % (1000 * 60)) / 1000);

      if (hrs > 0) {
        setTimeLeft(`${hrs}h ${mins}m left`);
      } else if (mins > 0) {
        setTimeLeft(`${mins}m ${secs}s left`);
      } else {
        setTimeLeft(`${secs}s left`);
      }
      return true;
    };

    const isActive = calculateTimeLeft();
    if (!isActive) return;

    const interval = setInterval(() => {
      const active = calculateTimeLeft();
      if (!active) {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [url.expiresAt, onExpire]);

  return (
    <div className="flex flex-row md:flex-col border border-gray-200 rounded-xl bg-gray-50/50 text-center overflow-hidden min-w-[90px] shadow-2xs select-none">
      <div className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-gray-700">
        <HiOutlineCursorClick className="text-blue-500 text-sm" />
        <span>
          {url.clicks !== undefined
            ? url.clicks
            : url.visitedHistory?.length || 0}{" "}
          clicks
        </span>
      </div>
      <div className="hidden md:block border-t border-gray-200" />
      <div className="border-l md:border-l-0 md:border-t border-gray-200" />
      <div className="flex items-center justify-center gap-1 px-2.5 py-1.5 md:py-1 text-[10px] font-medium text-orange-500 bg-white">
        <FaRegClock className="text-[10px]" />
        <span>{timeLeft}</span>
      </div>
    </div>
  );
}
