"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "blocked">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("blocked");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <button className="button secondary" onClick={copy} aria-live="polite">
      {state === "copied" ? <Check size={16} /> : <Copy size={16} />}
      {state === "copied"
        ? "Copied"
        : state === "blocked"
          ? email
          : "Copy email"}
    </button>
  );
}
