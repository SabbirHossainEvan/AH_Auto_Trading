"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once mounted on the client. Useful to gate content that
 * depends on browser APIs (e.g. window.location.hash) to avoid SSR mismatch.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);
  return mounted;
}
