"use client";
import { useState } from "react";
import { Copy as Icon } from "lucide-react";
import { site } from "@/lib/site";
export default function Copy() {
  const [message, set] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      set("Copied!");
    } catch {
      set("Select the address to copy it");
    }
  }
  return (
    <button onClick={copy} aria-live="polite">
      <Icon size={20} />
      {message}
    </button>
  );
}
