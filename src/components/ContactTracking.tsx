"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

// Sends a GA4 event whenever a visitor taps a phone, WhatsApp, email or Instagram link.
export default function ContactTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      let method: string | null = null;
      if (href.startsWith("tel:")) method = "phone";
      else if (href.includes("wa.me/")) method = "whatsapp";
      else if (href.startsWith("mailto:")) method = "email";
      else if (href.includes("instagram.com")) method = "instagram";
      if (method) sendGAEvent("event", method === "instagram" ? "social_click" : "contact", { method, page_path: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
