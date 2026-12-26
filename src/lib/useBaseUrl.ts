"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

export function useBaseUrl(fallback = "http://localhost:3000"): string {
  return useSyncExternalStore(
    noopSubscribe,
    () => window.location.origin,
    () => fallback
  );
}
