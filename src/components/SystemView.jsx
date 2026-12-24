"use client";
import { useState } from "react";
import Image from "next/image";
import {
  Monitor,
  Network,
  Smartphone,
  MapPinned,
  Database,
  LayoutGrid,
  Radio,
  ArrowRight,
} from "lucide-react";

const flows = {
  realty: [
    [
      MapPinned,
      "Location",
      "A buyer chooses a location. Google Places resolves the search so the map can show the area.",
    ],
    [
      Database,
      "Listings",
      "Supabase stores property details in PostgreSQL. The app reads the listings for the search.",
    ],
    [
      LayoutGrid,
      "Results",
      "Next.js displays property details. Buyers can enquire, while realtors have their own tools to manage listings.",
    ],
  ],
  tactyle: [
    [
      Smartphone,
      "Phone",
      "A visitor scans a QR code to pair a phone browser with a display on the same local network.",
    ],
    [
      Radio,
      "WebSocket",
      "The phone sends controls over an open WebSocket connection. Each gesture can reach the display without a page reload.",
    ],
    [
      Monitor,
      "Display",
      "The screen responds to the incoming controls. The Ubuntu installation runs locally, even without internet access.",
    ],
  ],
};
function ResponsivePreview({ title, lead }) {
  const [mobile, setMobile] = useState(false);
  return (
    <div className="system">
      <div className="view-switch" role="group" aria-label={title + " preview"}>
        <button aria-pressed={!mobile} onClick={() => setMobile(false)}>
          <Monitor size={18} /> Desktop
        </button>
        <button aria-pressed={mobile} onClick={() => setMobile(true)}>
          <Smartphone size={18} /> Mobile
        </button>
      </div>
      <div className="product responsive-preview" data-mobile={mobile}>
        <Image
          src="/project/movr.webp"
          width={1350}
          height={900}
          alt={mobile ? "" : title + " desktop homepage"}
          preload={lead}
          unoptimized
        />
        <Image
          src="/project/movr-mobile.webp"
          width={390}
          height={844}
          alt={mobile ? title + " mobile homepage" : ""}
          unoptimized
        />
      </div>
    </div>
  );
}

export default function SystemView({ image, title, lead }) {
  const [inside, inspect] = useState(false);
  const [step, select] = useState(0);
  const steps = flows[image];
  if (image === "movr") return <ResponsivePreview title={title} lead={lead} />;
  return (
    <div className="system">
      <div className="view-switch" role="group" aria-label={title + " view"}>
        <button aria-pressed={!inside} onClick={() => inspect(false)}>
          <Monitor size={18} />
          Product
        </button>
        <button aria-pressed={inside} onClick={() => inspect(true)}>
          <Network size={18} />
          How it works
        </button>
      </div>
      <div className="product">
        {inside ? (
          <div className="diagram">
            <div className="nodes" role="group" aria-label="System components">
              {steps.map(([Icon, label], i) => (
                <button
                  key={label}
                  aria-pressed={step === i}
                  onClick={() => select(i)}
                >
                  <Icon />
                  {label}
                </button>
              ))}
            </div>
            <p key={step} aria-live="polite">
              {steps[step][2]}
            </p>
            <button
              className="next-step"
              onClick={() => select((step + 1) % steps.length)}
            >
              {step === 2 ? "Start again" : "Next step"}{" "}
              <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <Image
            src={"/project/" + image + ".webp"}
            width={1350}
            height={900}
            alt={title + " homepage"}
            preload={lead}
            fetchPriority={lead ? "high" : undefined}
            unoptimized
          />
        )}
      </div>
    </div>
  );
}
