"use client";

import { useState, type ReactNode } from "react";
import {
  FaApple,
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FcAndroidOs, FcGlobe, FcGoogle, FcLinux } from "react-icons/fc";
import { FiArrowUpRight, FiGlobe, FiMapPin, FiMonitor } from "react-icons/fi";
import {
  ChromeLogo,
  DesktopLogo,
  EdgeLogo,
  FirefoxLogo,
  MobileLogo,
  SafariLogo,
  TabletLogo,
  WindowsLogo,
} from "@/components/dashboard/analytics/BrandLogos";
import {
  getHostname,
  type FilterKey,
} from "@/components/dashboard/analytics/analyticsFilters";

const COUNTRY_ISO_MAP: Record<string, string> = {
  india: "in",
  "united states": "us",
  usa: "us",
  "united kingdom": "gb",
  uk: "gb",
  canada: "ca",
  germany: "de",
  france: "fr",
  australia: "au",
  japan: "jp",
  china: "cn",
  brazil: "br",
  singapore: "sg",
  netherlands: "nl",
  spain: "es",
  italy: "it",
  sweden: "se",
  switzerland: "ch",
  ireland: "ie",
  "south korea": "kr",
  mexico: "mx",
  indonesia: "id",
  philippines: "ph",
  pakistan: "pk",
  bangladesh: "bd",
  nepal: "np",
  "sri lanka": "lk",
  uae: "ae",
  "united arab emirates": "ae",
  "saudi arabia": "sa",
  russia: "ru",
  poland: "pl",
  turkey: "tr",
  vietnam: "vn",
  thailand: "th",
  malaysia: "my",
  "south africa": "za",
  nigeria: "ng",
  argentina: "ar",
  "new zealand": "nz",
};

function getCountryIsoCode(country: string): string | null {
  const cleaned = country.trim().toLowerCase();
  if (/^[a-z]{2}$/.test(cleaned)) return cleaned;
  return COUNTRY_ISO_MAP[cleaned] ?? null;
}

function isLocalHost(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.")
  );
}

export function ShortLinkIcon({ size = 16 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.svg"
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="rounded-[4px] object-contain shrink-0"
    />
  );
}

export function SiteFavicon({
  hostname,
  fallback,
  size = 16,
}: {
  hostname: string;
  fallback?: ReactNode;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (!hostname || isLocalHost(hostname) || failed) {
    return <>{fallback ?? <ShortLinkIcon size={size} />}</>;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="rounded-[4px] object-contain shrink-0"
      onError={() => setFailed(true)}
    />
  );
}

export function CountryFlag({ country }: { country: string }) {
  const [failed, setFailed] = useState(false);
  const iso = getCountryIsoCode(country);

  if (!iso || failed) {
    return <FiGlobe className="text-emerald-700 shrink-0" size={14} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://flagcdn.com/w40/${iso}.png`}
      alt=""
      width={18}
      height={13}
      className="w-[18px] h-[13px] rounded-[2px] object-cover shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
      onError={() => setFailed(true)}
    />
  );
}

const DIRECT_ICON = (
  <span className="w-4 h-4 rounded-full bg-white/90 border border-gray-200/80 flex items-center justify-center shrink-0">
    <FiArrowUpRight className="text-gray-700" size={10} />
  </span>
);

const SOURCE_ICON_MAP: Record<string, ReactNode> = {
  Direct: DIRECT_ICON,
  GitHub: <FaGithub className="text-[#181717] shrink-0" size={14} />,
  LinkedIn: <FaLinkedin className="text-[#0A66C2] shrink-0" size={14} />,
  "X (Twitter)": <FaXTwitter className="text-black shrink-0" size={14} />,
  Google: <FcGoogle className="shrink-0" size={15} />,
  Facebook: <FaFacebook className="text-[#1877F2] shrink-0" size={14} />,
  WhatsApp: <FaWhatsapp className="text-[#25D366] shrink-0" size={15} />,
  Unknown: <FcGlobe className="shrink-0" size={15} />,
};

const BROWSER_ICON_MAP: Record<string, ReactNode> = {
  Edge: <EdgeLogo size={15} />,
  Chrome: <ChromeLogo size={15} />,
  Firefox: <FirefoxLogo size={15} />,
  Safari: <SafariLogo size={15} />,
  Other: <FcGlobe className="shrink-0" size={15} />,
};

const OS_ICON_MAP: Record<string, ReactNode> = {
  iOS: <FaApple className="text-[#1D1D1F] shrink-0" size={15} />,
  Android: <FcAndroidOs className="shrink-0" size={16} />,
  Windows: <WindowsLogo size={14} />,
  macOS: <FaApple className="text-[#1D1D1F] shrink-0" size={15} />,
  Linux: <FcLinux className="shrink-0" size={16} />,
  Other: <FiMonitor className="text-gray-500 shrink-0" size={14} />,
};

const DEVICE_ICON_MAP: Record<string, ReactNode> = {
  Tablet: <TabletLogo size={16} />,
  Mobile: <MobileLogo size={16} />,
  Desktop: <DesktopLogo size={16} />,
  Unknown: <FiMonitor className="text-gray-400 shrink-0" size={14} />,
};

export function getFilterOptionIcon(key: FilterKey, value: string): ReactNode {
  switch (key) {
    case "link":
      return <ShortLinkIcon />;
    case "destination":
      return <SiteFavicon hostname={getHostname(value)} />;
    case "country":
      return <CountryFlag country={value} />;
    case "city":
      return <FiMapPin className="text-emerald-700 shrink-0" size={14} />;
    case "continent":
      return <FiGlobe className="text-emerald-700 shrink-0" size={14} />;
    case "browser":
      return BROWSER_ICON_MAP[value] ?? <FcGlobe className="shrink-0" size={15} />;
    case "os":
      return OS_ICON_MAP[value] ?? <FiMonitor className="text-gray-500 shrink-0" size={14} />;
    case "device":
      return DEVICE_ICON_MAP[value] ?? <FiMonitor className="text-gray-400 shrink-0" size={14} />;
    case "referrer":
      return SOURCE_ICON_MAP[value] ?? <SiteFavicon hostname={value} />;
  }
}
