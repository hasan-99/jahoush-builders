"use client";

import { useEffect, useState } from "react";
import { SpiralAnimation } from "@/components/ui/spiral-animation";

const loaderStorageKey = "jahoush-builders-loader-seen-session-v2";

export default function SiteLoader() {
  const [status, setStatus] = useState<"visible" | "leaving" | "hidden">("visible");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = window.sessionStorage.getItem(loaderStorageKey) === "true";

    if (reducedMotion || alreadySeen) {
      window.sessionStorage.setItem(loaderStorageKey, "true");
      const skipTimer = window.setTimeout(() => setStatus("hidden"), 0);
      return () => window.clearTimeout(skipTimer);
    }

    const exitTimer = window.setTimeout(() => {
      window.sessionStorage.setItem(loaderStorageKey, "true");
      setStatus("leaving");
    }, 3000);
    const hideTimer = window.setTimeout(() => setStatus("hidden"), 3600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (status === "hidden") return null;

  return (
    <div className={`site-loader ${status === "leaving" ? "is-leaving" : ""}`} role="status" aria-label="Loading Jahoush Builders">
      <SpiralAnimation />
      <div className="site-loader-scrim" aria-hidden="true" />
      <div className="site-loader-lockup">
        <span>J.B. Jahoush Builders</span>
        <b>Building Cyprus with control.</b>
      </div>
    </div>
  );
}
