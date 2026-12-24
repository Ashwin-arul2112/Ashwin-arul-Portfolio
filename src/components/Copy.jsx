"use client";
import { useEffect, useState } from "react";
import { Check, Copy as Icon } from "lucide-react";
import { site } from "@/lib/site";
export default function Copy() {
  const [message, set] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => set(""), 2400);
    return () => clearTimeout(timer);
  }, [message]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      set("Copied!");
    } catch {
      set("Copy blocked by browser");
    }
  }
  return (
    <button className="copy-mail" onClick={copy} title="Copy email" aria-label="Copy email">
      {message === "Copied!" ? <Check size={20} /> : <Icon size={20} />}
      <span role="status">{message}</span>
    </button>
  );
}
