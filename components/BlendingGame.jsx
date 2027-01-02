"use client";

import { useEffect } from "react";
import { trackBlending } from "@/lib/analytics";

const EVENTS = new Set(["start", "finish", "download", "share", "invite"]);

export default function BlendingGame() {
  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== window.location.origin || !EVENTS.has(e.data?.blending)) return;
      const { blending, score, bottles, fragrance } = e.data;
      trackBlending(blending, { score, bottles, fragrance });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      className="blendgame"
      src="/blending-game/index.html"
      title="Domanic Blending, game meracik parfum"
      allow="autoplay; web-share"
    />
  );
}
