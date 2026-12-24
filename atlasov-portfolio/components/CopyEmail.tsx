"use client";

import { useState } from "react";

export default function CopyEmail({ email, labels }: { email: string; labels: { copy: string; copied: string; copyFailed: string } }) {
  const [state, setState] = useState<"copy" | "copied" | "copyFailed">("copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("copyFailed");
    }
  }
  return (
    <button type="button" onClick={copy} className="link cursor-pointer">
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
