type LogoProps = {
  size?: number;
};

export function ChromeLogo({ size = 15 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="24" cy="24" r="21" fill="#34A853" />
      <path
        fill="#EA4335"
        d="M5.81 13.5A21 21 0 0 1 42.19 13.5H24a10.5 10.5 0 0 0-9.09 5.25L5.81 13.5Z"
      />
      <path
        fill="#FBBC05"
        d="M42.19 13.5A21 21 0 0 1 24 45l9.09-15.75A10.5 10.5 0 0 0 24 13.5h18.19Z"
      />
      <path
        fill="#EA4335"
        d="M5.81 13.5l9.1 5.25A10.5 10.5 0 0 1 24 13.5h18.19A21 21 0 0 0 5.81 13.5Z"
      />
      <path
        fill="#34A853"
        d="M5.81 13.5l9.1 15.75A10.5 10.5 0 0 0 33.09 29.25L24 45A21 21 0 0 1 5.81 13.5Z"
      />
      <circle cx="24" cy="24" r="10.5" fill="#fff" />
      <circle cx="24" cy="24" r="8.2" fill="#4285F4" />
    </svg>
  );
}

export function EdgeLogo({ size = 15 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="edge-green" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0C59A4" />
          <stop offset="45%" stopColor="#148EE6" />
          <stop offset="100%" stopColor="#35D09D" />
        </linearGradient>
        <linearGradient id="edge-blue" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0C3F7D" />
          <stop offset="65%" stopColor="#1078CE" />
          <stop offset="100%" stopColor="#1BB8E8" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="21" fill="url(#edge-green)" />
      <path
        fill="url(#edge-blue)"
        d="M24 45C12.4 45 3 35.6 3 24c0-4.9 1.7-9.5 4.5-13.1C5.7 16.5 8.1 24 14.2 27.6c3.8 2.2 8.7 2.2 12.6.6 3.5-1.5 6.8-.9 8.7 1.3 2.5 2.9 1.5 7.4-2.1 10.7C30.8 42.6 27.6 45 24 45Z"
      />
      <circle cx="24" cy="24.5" r="9.2" fill="#fff" />
      <path
        fill="#0E69B8"
        d="M29.4 32.1c-4.7 2.2-11.8 1.4-13.9-4.1-.7-1.9-.6-4 .1-5.8-.9-1-2.5-2.1-4.8-1.9-2.8.2-5 2.6-5.2 5.4-.3 4.8 1.9 9.7 5.9 12.8 4.4 3.4 10.3 4.8 15.9 3.6 3.7-.8 7-2.6 9.5-5.2 1.2-1.2 1-3.2-.4-4.2-2.2-1.5-4.7-1.7-7.1-.6Z"
      />
    </svg>
  );
}

export function FirefoxLogo({ size = 15 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="ff-globe" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D64D8" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="ff-flame" x1="0.85" y1="0.1" x2="0.15" y2="0.9">
          <stop offset="0%" stopColor="#FFD23F" />
          <stop offset="48%" stopColor="#FF7139" />
          <stop offset="100%" stopColor="#E12D39" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="11" fill="url(#ff-globe)" />
      <path
        fill="url(#ff-flame)"
        d="M36.5 9.8c2.6 2.9 4.5 6.8 4.8 11.2.8 10.6-7.1 19.9-17.7 20.7-10.6.8-19.9-7.1-20.7-17.7-.4-5.4 1.3-10.4 4.4-14.2 1.2-1.5 2.7-2.8 4.3-3.9-.8 2.4-1 5-.4 7.7.8 3.6 3.1 6.6 6.2 8.2-2.7-2.8-3.8-6.9-2.8-10.8 1-3.8 4.1-6.8 7.9-7.6-1.4 2.1-1.9 4.7-1.2 7.3.6 2.3 2.1 4.1 4 5.2-2.5.4-4.7 2.2-5.4 4.8-1 3.7 1.2 7.5 4.9 8.5 3.7 1 7.5-1.2 8.5-4.9.8-2.9-.3-5.9-2.5-7.6 1.5-2.6 1.7-5.9.5-8.9-1.2-3.2-.6-6.2-.8-8Z"
      />
      <circle cx="25" cy="25" r="7.2" fill="url(#ff-globe)" opacity="0.9" />
    </svg>
  );
}

export function SafariLogo({ size = 15 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="24" cy="24" r="21" fill="#E5E7EB" />
      <circle cx="24" cy="24" r="18" fill="#1B9AF7" />
      <circle
        cx="24"
        cy="24"
        r="15.5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
        strokeDasharray="1.4 3.47"
        strokeOpacity="0.9"
      />
      <polygon points="34,14 26.8,26.8 21.2,21.2" fill="#EF4444" />
      <polygon points="14,34 21.2,21.2 26.8,26.8" fill="#F8FAFC" />
      <circle cx="24" cy="24" r="1.4" fill="#1E293B" />
    </svg>
  );
}

export function WindowsLogo({ size = 14 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="2" width="9.2" height="9.2" rx="1" fill="#F25022" />
      <rect x="12.8" y="2" width="9.2" height="9.2" rx="1" fill="#7FBA00" />
      <rect x="2" y="12.8" width="9.2" height="9.2" rx="1" fill="#00A4EF" />
      <rect x="12.8" y="12.8" width="9.2" height="9.2" rx="1" fill="#FFB900" />
    </svg>
  );
}

export function MobileLogo({ size = 16 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="6" y="2" width="12" height="20" rx="2.5" fill="#1E293B" />
      <rect x="7.5" y="4.2" width="9" height="14.2" rx="1" fill="#38BDF8" />
      <circle cx="12" cy="20.1" r="0.9" fill="#94A3B8" />
    </svg>
  );
}

export function TabletLogo({ size = 16 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="4" y="2" width="16" height="20" rx="2.5" fill="#1E293B" />
      <rect x="5.8" y="4" width="12.4" height="14.4" rx="1" fill="#38BDF8" />
      <circle cx="12" cy="20.1" r="0.9" fill="#94A3B8" />
    </svg>
  );
}

export function DesktopLogo({ size = 16 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="2" y="3" width="20" height="13.5" rx="2" fill="#1E293B" />
      <rect x="3.6" y="4.6" width="16.8" height="10.3" rx="0.8" fill="#38BDF8" />
      <rect x="10.2" y="16.5" width="3.6" height="3" fill="#475569" />
      <rect x="7" y="19.5" width="10" height="2" rx="1" fill="#1E293B" />
    </svg>
  );
}
