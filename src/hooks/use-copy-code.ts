"use client";

import { useEffect, useRef, useState } from "react";

export function useCopyCode() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const sequence = useRef(0);
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => { sequence.current++; clearTimeout(reset.current); }, []);

  async function copy(text: string, label: string) {
    const request = ++sequence.current;
    clearTimeout(reset.current);
    setFeedback(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(text);
      if (request !== sequence.current) return;
      setFeedback(`${label} copied!`);
      reset.current = setTimeout(() => setFeedback(null), 2000);
    } catch {
      if (request === sequence.current) setFeedback("Could not copy. Select the code and copy it manually, or check clipboard permissions.");
    }
  }
  return { copy, feedback };
}
