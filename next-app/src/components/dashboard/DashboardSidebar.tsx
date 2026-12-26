"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaGear, FaPlus } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import { PiLinkLight } from "react-icons/pi";
import { SiSimpleanalytics } from "react-icons/si";
import SidebarProfile from "@/components/dashboard/SidebarProfile";
import type { DashboardUser } from "@/types/url";

export type DashboardTab = "links" | "analytics" | "profile";

type DashboardSidebarProps = {
  user: DashboardUser;
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
  onOpenCreate: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

type NavGroup = {
  label: string;
  items: {
    id: string;
    label: string;
    icon: ReactNode;
    active?: boolean;
    onClick: () => void;
  }[];
};

export default function DashboardSidebar({
  user,
  activeTab,
  onSelectTab,
  onOpenCreate,
  mobileOpen,
  onCloseMobile,
}: DashboardSidebarProps) {
  const navGroups: NavGroup[] = [
    {
      label: "BUILD",
      items: [
        {
          id: "links",
          label: "Links",
          icon: <PiLinkLight size={15} />,
          active: activeTab === "links",
          onClick: () => {
            onSelectTab("links");
            onCloseMobile();
          },
        },
        {
          id: "create",
          label: "Create Link",
          icon: <FaPlus size={12} />,
          onClick: () => {
            onOpenCreate();
            onCloseMobile();
          },
        },
      ],
    },
    {
      label: "ANALYZE",
      items: [
        {
          id: "analytics",
          label: "Analytics",
          icon: <SiSimpleanalytics size={12} />,
          active: activeTab === "analytics",
          onClick: () => {
            onSelectTab("analytics");
            onCloseMobile();
          },
        },
      ],
    },
    {
      label: "MANAGE",
      items: [
        {
          id: "profile",
          label: "Profile",
          icon: <FaGear size={13} />,
          active: activeTab === "profile",
          onClick: () => {
            onSelectTab("profile");
            onCloseMobile();
          },
        },
      ],
    },
  ];

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full gap-6 p-4">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 px-1">
          <Link
            href="/"
            className="flex items-center gap-2 text-base font-medium tracking-tight text-gray-950"
          >
            <Image
              src="/logo.svg"
              alt="SquishURL Logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg object-contain shrink-0"
            />
            <span>SquishURL</span>
          </Link>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
          >
            <IoIosClose size={22} />
          </button>
        </div>

        <nav className="space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="px-2.5 mb-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-gray-400">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const baseClass = `w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors ${
                    item.active
                      ? "bg-white text-gray-950 font-medium border border-gray-200/80 shadow-2xs"
                      : "text-gray-600 hover:text-gray-950 hover:bg-gray-200/50 border border-transparent"
                  }`;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.onClick}
                      className={`${baseClass} cursor-pointer text-left`}
                    >
                      <span
                        className={
                          item.active ? "text-gray-900" : "text-gray-400"
                        }
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div>
        <SidebarProfile
          user={user}
          onSelectProfile={() => {
            onSelectTab("profile");
            onCloseMobile();
          }}
        />
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/30 backdrop-blur-xs"
          />
          <aside className="relative w-72 max-w-[85vw] bg-[#f8f9fa] h-full overflow-y-auto shadow-xl z-10">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
}
