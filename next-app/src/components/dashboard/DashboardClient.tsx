"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { FaBars } from "react-icons/fa6";
import toast from "react-hot-toast";
import DashboardSidebar, {
  type DashboardTab,
} from "@/components/dashboard/DashboardSidebar";
import DashboardLinksSection, {
  type SortOption,
} from "@/components/dashboard/DashboardLinksSection";
import DashboardAnalyticsSection from "@/components/dashboard/DashboardAnalyticsSection";
import DashboardProfileSection from "@/components/dashboard/DashboardProfileSection";
import CreateLinkModal from "@/components/dashboard/CreateLinkModal";
import AnalyticsModal from "@/components/urls/AnalyticsModal";
import { deleteUrl, getUserUrls, updateUrl } from "@/services/urlService";
import type { DashboardUser, ShortUrlItem } from "@/types/url";

type DashboardClientProps = {
  user: DashboardUser;
  initialTab?: DashboardTab;
};

export default function DashboardClient({
  user,
  initialTab = "links",
}: DashboardClientProps) {
  const [urls, setUrls] = useState<ShortUrlItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<DashboardTab>(initialTab);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [activeAnalyticsUrl, setActiveAnalyticsUrl] =
    useState<ShortUrlItem | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const baseUrl = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => "http://localhost:3000",
  );

  const handleSelectTab = (tab: DashboardTab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === "links") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", tab);
    }
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`
    );
  };

  useEffect(() => {
    let active = true;
    const fetchUrls = async () => {
      try {
        setLoading(true);
        const res = await getUserUrls();
        if (active) {
          setUrls(res.data || []);
        }
      } catch {
        toast.error("Failed to retrieve shortened links");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };
    fetchUrls();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteUrl(id);
      toast.success("URL deleted successfully");
      setUrls((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to delete URL");
    }
  };

  const handleUpdate = async (id: string, newUrl: string) => {
    try {
      const res = await updateUrl(id, newUrl);
      toast.success("Destination URL updated!");
      setUrls((prev) =>
        prev.map((item) =>
          item._id === id
            ? { ...item, redirectUrl: res.data.redirectUrl }
            : item,
        ),
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to update URL");
      throw err;
    }
  };

  const totalLinks = urls.length;
  const totalClicks = urls.reduce(
    (sum, item) => sum + (item.visitedHistory?.length || 0),
    0,
  );
  const averageClicks =
    totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : "0.0";

  const filteredUrls = useMemo(() => {
    const query = searchTerm.toLowerCase();
    return urls
      .filter(
        (item) =>
          item.shortId.toLowerCase().includes(query) ||
          item.redirectUrl.toLowerCase().includes(query),
      )
      .sort((a, b) => {
        switch (sortBy) {
          case "newest":
            return (
              new Date(b.createdAt || 0).getTime() -
              new Date(a.createdAt || 0).getTime()
            );
          case "oldest":
            return (
              new Date(a.createdAt || 0).getTime() -
              new Date(b.createdAt || 0).getTime()
            );
          case "clicks_desc":
            return (
              (b.visitedHistory?.length || 0) - (a.visitedHistory?.length || 0)
            );
          case "clicks_asc":
            return (
              (a.visitedHistory?.length || 0) - (b.visitedHistory?.length || 0)
            );
          default:
            return 0;
        }
      });
  }, [urls, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col lg:flex-row">
      <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200/80 sticky top-0 z-30">
        <span className="text-sm font-medium text-gray-950">
          SquishURL Dashboard
        </span>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(true)}
          aria-label="Open sidebar"
          className="p-2 rounded-lg border border-gray-200 bg-gray-50 text-gray-700 hover:text-gray-950 cursor-pointer"
        >
          <FaBars size={15} />
        </button>
      </div>

      <DashboardSidebar
        user={user}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenCreate={() => setCreateModalOpen(true)}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <main className="flex-1 min-w-0 p-2 sm:p-3 lg:pl-0 flex">
        <div className="flex-1 min-w-0 bg-white border border-gray-200/80 rounded-2xl p-5 sm:p-8 shadow-2xs flex flex-col">
          {activeTab === "links" && (
            <DashboardLinksSection
              user={user}
              urls={filteredUrls}
              loading={loading}
              baseUrl={baseUrl}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onOpenCreate={() => setCreateModalOpen(true)}
              onDelete={handleDelete}
              onUpdate={handleUpdate}
              onViewAnalytics={setActiveAnalyticsUrl}
            />
          )}

          {activeTab === "analytics" && (
            <DashboardAnalyticsSection
              urls={urls}
              baseUrl={baseUrl}
              totalLinks={totalLinks}
              totalClicks={totalClicks}
              averageClicks={averageClicks}
              onViewAnalytics={setActiveAnalyticsUrl}
            />
          )}

          {activeTab === "profile" && (
            <DashboardProfileSection
              user={user}
              totalLinks={totalLinks}
              totalClicks={totalClicks}
              averageClicks={averageClicks}
            />
          )}
        </div>
      </main>

      <CreateLinkModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={(newItem) => {
          setUrls((prev) => [newItem, ...prev]);
          handleSelectTab("links");
        }}
      />

      {activeAnalyticsUrl && (
        <AnalyticsModal
          url={activeAnalyticsUrl}
          onClose={() => setActiveAnalyticsUrl(null)}
          baseUrl={baseUrl}
        />
      )}
    </div>
  );
}
