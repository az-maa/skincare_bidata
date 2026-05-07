import { useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";

const API_URL = "http://localhost:3000/track";

// ─── User ID: generate once, persist in localStorage ─────────────────────────
function getUserId() {
  let uid = localStorage.getItem("glow_user_id");
  if (!uid) {
    uid = `user_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem("glow_user_id", uid);
  }
  return uid;
}

// ─── Core send function ───────────────────────────────────────────────────────
async function sendEvent(payload) {
  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      // keepalive: true enables sending even during page unload
      keepalive: true,
    });
  } catch {
    // Fail silently — tracking should never break the UI
  }
}

// ─── Build a full event object ────────────────────────────────────────────────
function buildEvent(eventType, page, metadata = {}) {
  return {
    user_id: getUserId(),
    event_type: eventType,
    page,
    timestamp: new Date().toISOString(),
    metadata: {
      ...metadata,
      screen_width: window.innerWidth,
      user_agent: navigator.userAgent.slice(0, 80),
    },
  };
}

// ─── Main hook ────────────────────────────────────────────────────────────────
export function useTracking() {
  const location = useLocation();
  const pageEnterTime = useRef(Date.now());
  const maxScrollRef = useRef(0);
  const scrollListenerRef = useRef(null);

  // Track page views + time-on-page cleanup
  useEffect(() => {
    const page = location.pathname;
    pageEnterTime.current = Date.now();
    maxScrollRef.current = 0;

    // Page view event
    sendEvent(buildEvent("page_view", page, { referrer: document.referrer || "direct" }));

    // Scroll depth tracker
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) return;
      const pct = Math.round((scrolled / total) * 100);
      if (pct > maxScrollRef.current) {
        maxScrollRef.current = pct;
      }
    };

    scrollListenerRef.current = handleScroll;
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Cleanup: fire time-on-page + scroll depth on leave
    return () => {
      window.removeEventListener("scroll", handleScroll);
      const timeSpent = Math.round((Date.now() - pageEnterTime.current) / 1000);
      sendEvent(
        buildEvent("page_exit", page, {
          time_spent_seconds: timeSpent,
          max_scroll_depth_pct: maxScrollRef.current,
        })
      );
    };
  }, [location.pathname]);

  // ── Reusable trackEvent function ────────────────────────────────────────────
  const trackEvent = useCallback(
    (eventType, metadata = {}) => {
      sendEvent(buildEvent(eventType, location.pathname, metadata));
    },
    [location.pathname]
  );

  return { trackEvent };
}

// ─── Standalone helper (for use outside hook context) ─────────────────────────
export function trackEvent(eventType, page, metadata = {}) {
  sendEvent(buildEvent(eventType, page, metadata));
}
