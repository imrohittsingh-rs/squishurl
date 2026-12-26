"use client";

import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaCheck,
  FaPen,
  FaTrash,
} from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import { SiSimpleanalytics } from "react-icons/si";
import { FiCopy } from "react-icons/fi";
import { HiOutlineCursorClick } from "react-icons/hi";
import { BsArrowReturnRight } from "react-icons/bs";
import { FaQrcode } from "react-icons/fa";
import toast from "react-hot-toast";
import TooltipBadge from "@/components/ui/TooltipBadge";
import UrlStats from "@/components/urls/UrlStats";
import QRCodeModal from "@/components/urls/QRCodeModal";
import DeleteUrlModal from "@/components/urls/DeleteUrlModal";
import {
  getHostname,
  stripProtocol,
} from "@/components/dashboard/analytics/analyticsFilters";
import { SiteFavicon } from "@/components/dashboard/analytics/analyticsIcons";
import type { DashboardUser, ShortUrlItem } from "@/types/url";

type UrlCardProps = {
  user?: DashboardUser | null;
  url: ShortUrlItem;
  baseUrl: string;
  onDelete?: (id: string) => void | Promise<void>;
  onUpdate?: (id: string, newUrl: string) => Promise<void>;
  onViewAnalytics?: (url: ShortUrlItem) => void;
  onExpire?: () => void;
};

export default function UrlCard({
  user,
  url,
  baseUrl,
  onDelete,
  onUpdate,
  onViewAnalytics,
  onExpire,
}: UrlCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(url.redirectUrl);
  const [copied, setCopied] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    setDeleting(true);
    try {
      await onDelete(url._id);
      setIsDeleteModalOpen(false);
    } finally {
      setDeleting(false);
    }
  };

  const shortUrlFull = `${baseUrl}/${url.shortId}`;
  const shortUrlDisplay = `${stripProtocol(baseUrl)}/${url.shortId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrlFull);
      setCopied(true);
      toast.success("Short URL copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy URL");
    }
  };

  const handleSave = async () => {
    if (!onUpdate) return;
    if (!editValue.trim()) {
      toast.error("Destination URL is required");
      return;
    }
    try {
      await onUpdate(url._id, editValue);
      setIsEditing(false);
    } catch {
      // Parent handles toast notification
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-gray-200/80 hover:border-gray-300/90 transition-colors min-w-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 min-w-0">
        <div className="flex items-start md:items-center gap-3.5 grow min-w-0">
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200/70 shrink-0 overflow-hidden">
            <SiteFavicon hostname={getHostname(url.redirectUrl)} size={20} />
          </div>

          <div className="min-w-0 grow">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-950 text-sm sm:text-base truncate">
                {shortUrlDisplay}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy Short URL"
                className="relative group flex items-center justify-center text-gray-400 hover:text-gray-700 cursor-pointer shrink-0 p-1 hover:bg-gray-50 rounded"
              >
                {copied ? (
                  <FaCheck className="text-green-600 text-xs" />
                ) : (
                  <FiCopy className="text-xs" />
                )}
                <TooltipBadge
                  label={copied ? "Copied!" : "Copy Short URL"}
                  position="top"
                />
              </button>
            </div>

            {isEditing ? (
              <div className="flex items-center gap-2 mt-2 w-full max-w-xl">
                <input
                  type="url"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="grow min-w-0 bg-gray-50 text-gray-900 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-gray-950"
                />
                <button
                  type="button"
                  onClick={handleSave}
                  aria-label="Save Changes"
                  className="relative group flex items-center justify-center text-green-600 hover:text-green-700 p-1.5 hover:bg-green-50 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <FaCheck />
                  <TooltipBadge label="Save Changes" position="top" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setEditValue(url.redirectUrl);
                  }}
                  aria-label="Cancel"
                  className="relative group flex items-center justify-center text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <IoIosClose size={22} />
                  <TooltipBadge label="Cancel" position="top" />
                </button>
              </div>
            ) : (
              <div className="text-gray-400 text-xs flex items-center gap-1.5 mt-1 min-w-0 max-w-full">
                <BsArrowReturnRight className="shrink-0" />
                <a
                  href={url.redirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  title={url.redirectUrl}
                  className="text-gray-500 hover:underline transition-all truncate min-w-0 flex-1"
                >
                  {url.redirectUrl}
                </a>
              </div>
            )}

            {!url.expiresAt && url.createdAt && (
              <div className="text-[11px] text-gray-400 mt-1 select-none">
                Created{" "}
                {new Date(url.createdAt).toLocaleDateString("en-IN")}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 w-full md:w-auto pt-3 md:pt-0 border-t border-gray-100 md:border-t-0 shrink-0">
          {url.expiresAt ? (
            <UrlStats url={url} onExpire={onExpire} />
          ) : (
            <span className="inline-flex items-center gap-1.5 border border-gray-200 bg-gray-50/70 text-gray-700 py-1.5 px-2.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 select-none font-mono">
              <HiOutlineCursorClick className="text-blue-500 text-sm" />
              {url.visitedHistory?.length || 0} clicks
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <a
              href={shortUrlFull}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Link"
              className="relative group flex items-center justify-center p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-800 rounded-lg transition-colors cursor-pointer"
            >
              <FaArrowUpRightFromSquare className="text-xs" />
              <TooltipBadge label="Visit Link" position="top" />
            </a>

            {user && (
              <button
                type="button"
                onClick={() => setIsQRModalOpen(true)}
                aria-label="Get QR Code"
                className="relative group flex items-center justify-center p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-lg transition-colors cursor-pointer"
              >
                <FaQrcode className="text-xs" />
                <TooltipBadge label="Get QR Code" position="top" />
              </button>
            )}

            {onViewAnalytics && !url.expiresAt && (
              <button
                type="button"
                onClick={() => onViewAnalytics(url)}
                aria-label="View Analytics"
                className="relative group flex items-center justify-center p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-blue-600 rounded-lg transition-colors cursor-pointer"
              >
                <SiSimpleanalytics className="text-xs" />
                <TooltipBadge label="View Analytics" position="top" />
              </button>
            )}

            {!url.expiresAt && (
              <>
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  disabled={isEditing}
                  aria-label="Edit Link"
                  className="relative group flex items-center justify-center p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-950 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <FaPen className="text-xs" />
                  <TooltipBadge label="Edit Link" position="top" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsDeleteModalOpen(true)}
                  aria-label="Delete Link"
                  className="relative group flex items-center justify-center p-2 border border-gray-200 hover:bg-red-50 hover:border-red-200 text-gray-500 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                >
                  <FaTrash className="text-xs" />
                  <TooltipBadge
                    label="Delete Link"
                    position="top"
                    align="right"
                  />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {isQRModalOpen && (
        <QRCodeModal
          url={shortUrlFull}
          shortId={url.shortId}
          onClose={() => setIsQRModalOpen(false)}
        />
      )}

      <DeleteUrlModal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </div>
  );
}
