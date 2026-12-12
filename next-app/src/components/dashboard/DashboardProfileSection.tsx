"use client";

import Image from "next/image";
import { FaCalendarDays, FaEnvelope, FaUser } from "react-icons/fa6";
import LogoutButton from "@/components/auth/LogoutButton";
import type { DashboardUser } from "@/types/url";

type DashboardProfileSectionProps = {
  user: DashboardUser;
  totalLinks: number;
  totalClicks: number;
  averageClicks: string;
};

export default function DashboardProfileSection({
  user,
  totalLinks,
  totalClicks,
  averageClicks,
}: DashboardProfileSectionProps) {
  const displayName = user.name || "User";
  const avatarSrc = user.image || "/images/defaultUser.png";
  const joinedOn = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Active Member";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-medium text-gray-950 tracking-tight">
            Account Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage your account information and session.
          </p>
        </div>
        <LogoutButton size="sm" className="rounded-xl w-max" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200/80 p-6 text-center flex flex-col items-center">
          <Image
            src={avatarSrc}
            alt={displayName}
            width={88}
            height={88}
            className="w-22 h-22 rounded-full object-cover border border-gray-200 shadow-xs"
          />

          <h2 className="text-lg font-medium text-gray-950 mt-4 truncate max-w-full">
            {displayName}
          </h2>
          <span className="text-xs text-gray-400 truncate max-w-full mt-0.5">
            {user.email}
          </span>

          <div className="w-full border-t border-gray-100 my-5" />

          <div className="w-full flex items-center gap-3 text-left text-xs text-gray-500 font-medium px-1">
            <FaCalendarDays className="text-gray-400 text-sm shrink-0" />
            <div>
              <span className="block text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                Joined On
              </span>
              {joinedOn}
            </div>
          </div>
        </div>

        <div className="md:col-span-2 flex flex-col gap-5">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-4 rounded-xl border border-gray-200/80 text-center">
              <span className="block text-[10px] uppercase font-medium text-gray-400 tracking-wider">
                Total Links
              </span>
              <span className="text-xl font-medium text-gray-950 mt-1 block font-mono">
                {totalLinks}
              </span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200/80 text-center">
              <span className="block text-[10px] uppercase font-medium text-gray-400 tracking-wider">
                Total Clicks
              </span>
              <span className="text-xl font-medium text-gray-950 mt-1 block font-mono">
                {totalClicks}
              </span>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200/80 text-center">
              <span className="block text-[10px] uppercase font-medium text-gray-400 tracking-wider">
                Avg Clicks
              </span>
              <span className="text-xl font-medium text-gray-950 mt-1 block font-mono">
                {averageClicks}
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200/80 p-6">
            <h3 className="text-base font-medium text-gray-950 mb-5 flex items-center gap-2">
              <FaUser className="text-gray-500 text-sm" />
              Account Details
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-medium tracking-wider text-gray-400 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FaUser className="text-xs" />
                  </span>
                  <input
                    type="text"
                    value={displayName}
                    disabled
                    className="w-full bg-gray-50 border border-gray-200/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-medium tracking-wider text-gray-400 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <FaEnvelope className="text-xs" />
                  </span>
                  <input
                    type="email"
                    value={user.email || ""}
                    disabled
                    className="w-full bg-gray-50 border border-gray-200/80 rounded-xl pl-9 pr-4 py-2.5 text-sm text-gray-700 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
