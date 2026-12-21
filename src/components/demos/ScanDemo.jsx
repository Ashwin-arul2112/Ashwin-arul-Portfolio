"use client";

import { useState } from "react";
import Say from "@/components/Say";

const SAMPLES = {
  safe: "https://github.com/Ashwin-arul2112",
  risky: "http://secure-login.verify-account.example.com@192.0.2.10/update",
};

const BAIT = /login|verify|secure|account|update|confirm|password|bank|free|gift/i;

/* Reads the address only; nothing is fetched or sent anywhere. */
function inspect(text) {
  const value = text.trim();
  if (!value) return null;
  let url;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  const host = url.hostname;
  const shown = `${url.username} ${host}`;
  const numeric = /^\d+(\.\d+){3}$|^\[/.test(host);
  return [
    ["Encrypted connection", "Private connection (https)", url.protocol === "https:"],
    ["Named site, not a raw IP address", "Has a name, not just numbers", !numeric],
    ["No @ hiding the real address", "No @ hiding the real address", !url.username],
    ["Short enough to read", "Short enough to read", value.length <= 60],
    ["Few subdomains", "Not too many dots", numeric || host.split(".").length <= 3],
    ["No look-alike characters", "No look-alike letters", !host.includes("xn--")],
    ["No bait words in the domain", "No bait words like “login”", !BAIT.test(shown)],
  ];
}

export default function ScanDemo() {
  const [text, setText] = useState(SAMPLES.risky);
  const checks = inspect(text);
  const flags = checks?.filter(([, , ok]) => !ok).length ?? 0;

  const verdict = !checks
    ? { text: "Type a web address", tone: "text-dim" }
    : flags === 0
      ? { text: "No warning signs", tone: "text-text" }
      : flags < 3
        ? { text: `${flags} warning ${flags === 1 ? "sign" : "signs"}`, tone: "text-accent" }
        : { text: `${flags} warning signs`, tone: "bg-fill text-white" };

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2 p-3 pb-0 md:p-4 md:pb-0">
        <label className="sr-only" htmlFor="scan-url">
          Web address to check
        </label>
        <input
          id="scan-url"
          value={text}
          onChange={(event) => setText(event.target.value)}
          inputMode="url"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          className="h-12 min-w-0 flex-1 basis-40 border border-accent bg-screen px-3"
        />
        <button
          type="button"
          onClick={() => setText(SAMPLES.safe)}
          className="btn btn-small"
        >
          Safe one
        </button>
        <button
          type="button"
          onClick={() => setText(SAMPLES.risky)}
          className="btn btn-small"
        >
          Risky one
        </button>
      </div>

      <ul className="grid flex-1 content-center gap-x-6 px-4 py-2 sm:grid-cols-2 md:px-6">
        {(checks ?? []).map(([name, plain, ok]) => (
          <li key={name} className="flex items-center gap-3 py-1.5 leading-tight">
            <span
              className={`shrink-0 font-bold ${ok ? "text-dim" : "text-accent"}`}
              aria-hidden="true"
            >
              <Say simple={ok ? "[ ok ]" : "[ !! ]"} tech={ok ? "[pass]" : "[FAIL]"} />
            </span>
            <span>
              <Say simple={plain} tech={name} />
              <span className="sr-only">{ok ? ": passed" : ": failed"}</span>
            </span>
          </li>
        ))}
      </ul>

      <p
        role="status"
        className={`px-4 py-3 text-[1.35em] font-bold ${verdict.tone}`}
      >
        {verdict.text}
      </p>
    </div>
  );
}
