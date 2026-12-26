"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export function useDismissOnOutsideAndEscape<T extends HTMLElement>(
  ref: RefObject<T | null>,
  open: boolean,
  onClose: () => void
) {
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, open, onClose]);
}

export function useHoverPinMenu() {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [hoverDismissed, setHoverDismissed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const open = pinned || (hovered && !hoverDismissed);

  const close = () => {
    setPinned(false);
    setHovered(false);
  };

  useDismissOnOutsideAndEscape(containerRef, open, () => {
    close();
    setHoverDismissed(true);
  });

  const toggle = () => {
    if (open) {
      setPinned(false);
      setHoverDismissed(true);
    } else {
      setPinned(true);
      setHoverDismissed(false);
    }
  };

  const hoverProps = {
    onMouseEnter: () => {
      setHovered(true);
      setHoverDismissed(false);
    },
    onMouseLeave: () => {
      setHovered(false);
      setHoverDismissed(false);
    },
  };

  return { containerRef, open, close, toggle, hoverProps };
}
