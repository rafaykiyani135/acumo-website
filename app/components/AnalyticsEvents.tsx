"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function trackEvent(eventName: string, params: Record<string, string>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, params);
}

export default function AnalyticsEvents() {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== "https://calendly.com") return;
      const eventType = event.data?.event;
      if (typeof eventType !== "string") return;

      const page_path = window.location.pathname;

      if (eventType === "calendly.event_scheduled") {
        trackEvent("generate_lead", {
          method: "calendly_embed",
          page_path,
        });
      } else if (eventType === "calendly.date_and_time_selected") {
        trackEvent("begin_booking", {
          method: "calendly_embed",
          page_path,
        });
      }
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      const page_path = window.location.pathname;
      const link_text = (anchor.textContent || "").trim().slice(0, 80);

      if (href.includes("calendly.com")) {
        trackEvent("book_call_click", {
          method: "calendly_link",
          link_text,
          page_path,
        });
      } else if (href.startsWith("mailto:")) {
        trackEvent("contact_email_click", {
          method: "mailto",
          page_path,
        });
      } else if (href === "#inquiry" || href === "/#inquiry") {
        trackEvent("cta_blueprint_click", {
          link_text,
          page_path,
        });
      }
    };

    window.addEventListener("message", handleMessage);
    document.addEventListener("click", handleClick);

    return () => {
      window.removeEventListener("message", handleMessage);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
