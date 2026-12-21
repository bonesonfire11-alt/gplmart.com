"use client";

import { useEffect } from "react";

const JIVO_SRC = "//code.jivosite.com/widget/DDqH4AQI9z";

/**
 * Defers the Jivo chat widget until the visitor actually engages with the
 * page (scroll, pointer or keypress) or has read for a while - whichever
 * comes first. The widget is heavy third-party JavaScript; loading it
 * eagerly costs Core Web Vitals on every pageview for the large majority
 * of readers who never open chat.
 */
export function LazyJivo() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_JIVO_ENABLED === "false") return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const s = document.createElement("script");
      s.src = JIVO_SRC;
      s.async = true;
      document.body.appendChild(s);
      cleanup();
    };
    const events = ["scroll", "pointerdown", "keydown"] as const;
    const onEngage = () => load();
    const timer = setTimeout(load, 20_000); // engaged readers still get chat
    function cleanup() {
      clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, onEngage));
    }
    events.forEach((e) => window.addEventListener(e, onEngage, { once: true, passive: true }));
    return cleanup;
  }, []);
  return null;
}
