const SPOKES = Array.from({ length: 10 }, (_, index) => index);

const SPINNER_SIZES = {
  xs: "w-3.5 h-3.5",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-7 h-7",
} as const;

type SpinnerProps = {
  size?: keyof typeof SPINNER_SIZES;
  className?: string;
};

export function Spinner({ size = "md", className = "" }: SpinnerProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${SPINNER_SIZES[size]} shrink-0 ${className}`.trim()}
    >
      {SPOKES.map((index) => (
        <rect
          key={index}
          x="10.9"
          y="2"
          width="2.2"
          height="5.4"
          rx="1.1"
          fill="currentColor"
          transform={`rotate(${index * 36} 12 12)`}
          style={{
            animation: "radial-spinner-fade 0.85s linear infinite",
            animationDelay: `${-(SPOKES.length - index) * 0.085}s`,
          }}
        />
      ))}
    </svg>
  );
}

type LoaderProps = {
  size?: keyof typeof SPINNER_SIZES;
  label?: string;
  className?: string;
};

export default function Loader({
  size = "lg",
  label,
  className = "py-24",
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-label={label || "Loading"}
      className={`flex flex-col justify-center items-center gap-2.5 text-gray-900 ${className}`}
    >
      <Spinner size={size} />
      {label && <span className="text-xs text-gray-400 font-medium">{label}</span>}
    </div>
  );
}
