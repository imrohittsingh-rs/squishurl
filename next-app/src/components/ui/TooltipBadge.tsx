type TooltipBadgeProps = {
  label: string;
  align?: "left" | "center" | "right";
  position?: "top" | "bottom";
};

export default function TooltipBadge({
  label,
  align = "center",
  position = "bottom",
}: TooltipBadgeProps) {
  const alignmentClass =
    align === "right"
      ? "right-0 items-end"
      : align === "left"
        ? "left-0 items-start"
        : "left-1/2 -translate-x-1/2 items-center";

  const arrowAlignClass =
    align === "right" ? "mr-2" : align === "left" ? "ml-2.5" : "";

  const isTop = position === "top";
  const positionClass = isTop
    ? "bottom-full mb-2 origin-bottom"
    : "top-full mt-2 origin-top";

  const arrowEl = (
    <div
      className={`relative z-20 h-1.5 w-1.5 rotate-45 bg-white dark:bg-zinc-900 ${
        isTop
          ? "-mt-0.75 border-r border-b border-zinc-200 dark:border-zinc-800"
          : "-mb-0.75 border-l border-t border-zinc-200 dark:border-zinc-800"
      } ${arrowAlignClass}`}
    />
  );

  return (
    <div
      className={`pointer-events-none absolute z-30 hidden sm:flex scale-90 flex-col opacity-0 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 ${positionClass} ${alignmentClass}`}
    >
      {!isTop && arrowEl}
      <span className="relative z-10 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 py-1 font-sans text-xs font-medium leading-none text-zinc-950 shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50">
        {label}
      </span>
      {isTop && arrowEl}
    </div>
  );
}
