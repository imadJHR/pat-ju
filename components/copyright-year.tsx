"use client";

import { useEffect, useState } from "react";

/**
 * Renders the current year only after hydration so statically prerendered
 * pages cached across a new year never trigger a React hydration mismatch.
 */
export function CopyrightYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year === null ? "©" : `© ${year}`}</>;
}
