import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export default function FeatureCard({
  title,
  description,
  children,
  className = "",
}: FeatureCardProps) {
  return (
    <div
      className={`flex flex-col justify-between bg-white p-6 sm:p-8 lg:p-10 ${className}`}
    >
      <div className="relative w-full min-h-62 flex flex-col justify-center mb-8 select-none overflow-hidden">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-white via-white/85 to-transparent"
        />
      </div>

      <div className="text-center mt-auto">
        <h3 className="text-lg font-medium text-gray-950 tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mt-1.5 max-w-xs mx-auto leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
