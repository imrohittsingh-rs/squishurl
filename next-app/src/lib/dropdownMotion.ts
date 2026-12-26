export const DROPDOWN_PANEL_MOTION = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -4, scale: 0.98 },
  transition: { duration: 0.16, ease: "easeOut" as const },
};

export const DROPDOWN_PANEL_UP_MOTION = {
  initial: { opacity: 0, y: 6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 4, scale: 0.98 },
  transition: { duration: 0.16, ease: "easeOut" as const },
};

export function dropdownItemMotion(index: number, delayStep = 0.03) {
  return {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: 0.16,
      delay: Math.min(index * delayStep, 0.24),
      ease: "easeOut" as const,
    },
  };
}
