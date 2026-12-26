"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FaChevronUp, FaUser } from "react-icons/fa6";
import LogoutButton from "@/components/auth/LogoutButton";
import {
  DROPDOWN_PANEL_UP_MOTION,
  dropdownItemMotion,
} from "@/lib/dropdownMotion";
import type { DashboardUser } from "@/types/url";

type SidebarProfileProps = {
  user: DashboardUser;
  onSelectProfile: () => void;
};

export default function SidebarProfile({
  user,
  onSelectProfile,
}: SidebarProfileProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const displayName = user.name || "User";
  const email = user.email || "";
  const initial = displayName.trim().charAt(0).toUpperCase();
  const avatarSrc = user.image || "/images/defaultUser.png";

  return (
    <div
      className="relative"
      onMouseEnter={() => setMenuOpen(true)}
      onMouseLeave={() => {
        if (!confirmOpen) setMenuOpen(false);
      }}
    >
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            {...DROPDOWN_PANEL_UP_MOTION}
            className="absolute bottom-full left-0 right-0 pb-2 z-20"
          >
            <div className="bg-white border border-gray-200/80 rounded-xl shadow-lg p-2 space-y-1.5 overflow-hidden">
              <motion.button
                type="button"
                {...dropdownItemMotion(0)}
                onClick={() => {
                  setMenuOpen(false);
                  onSelectProfile();
                }}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-950 transition-colors cursor-pointer"
              >
                <FaUser size={11} className="text-gray-500" />
                Account Profile
              </motion.button>
              <motion.div {...dropdownItemMotion(1)}>
                <LogoutButton
                  size="sm"
                  fullWidth
                  className="rounded-lg text-xs py-1.5"
                  onConfirmOpenChange={(open) => {
                    setConfirmOpen(open);
                    if (!open) setMenuOpen(false);
                  }}
                  onSuccess={() => setMenuOpen(false)}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        aria-expanded={menuOpen}
        className={`w-full flex items-center justify-between gap-2.5 p-2 rounded-xl border transition-colors text-left ${
          menuOpen
            ? "bg-white border-gray-200/80"
            : "border-transparent hover:bg-white hover:border-gray-200/80"
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {!imgError ? (
            <Image
              src={avatarSrc}
              alt={displayName}
              width={32}
              height={32}
              onError={() => setImgError(true)}
              className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-gray-950 text-white flex items-center justify-center font-medium text-xs shrink-0">
              {initial}
            </div>
          )}

          <div className="min-w-0">
            <p className="text-xs font-medium text-gray-950 truncate leading-tight">
              {displayName}
            </p>
            <p className="text-[11px] text-gray-400 truncate leading-tight mt-0.5">
              {email}
            </p>
          </div>
        </div>

        <FaChevronUp
          size={11}
          className={`text-gray-400 shrink-0 transition-transform duration-150 ${
            menuOpen ? "rotate-180" : ""
          }`}
        />
      </div>
    </div>
  );
}
