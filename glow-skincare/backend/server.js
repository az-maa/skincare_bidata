const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// ── Config ────────────────────────────────────────────────────
const NIFI_URL = "http://localhost:9999/contentListener";
app.use(cors({ origin: "*" }));
app.use(express.json());

const eventLog = [];

function formatEvent(event) {
  return {
    ...event,
    received_at: new Date().toISOString(),
  };
}

async function forwardToNifi(event) {
  try {
    const res = await fetch(NIFI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(event),
    });
    if (!res.ok) {
      console.error(`[NIFI] Failed with status ${res.status}`);
    } else {
      console.log(`[NIFI] Forwarded: ${event.event_type}`);
    }
  } catch (err) {
    // NiFi being down should never crash your tracking server
    console.error(`[NIFI ERROR] ${err.message}`);
  }
}

app.post("/track", async (req, res) => {
  try {
    const event = req.body;

    if (!event || !event.event_type) {
      return res.status(400).json({ error: "Missing required field: event_type" });
    }

    const enriched = formatEvent(event);
    eventLog.push(enriched);

    console.log(
      `[TRACK] ${enriched.received_at} | ${enriched.event_type.padEnd(20)} | page: ${(enriched.page || "unknown").padEnd(20)} | user: ${enriched.user_id || "anon"}`
    );

    // Forward to NiFi asynchronously — don't await, don't block the response
    forwardToNifi(enriched);

    return res.status(200).json({ status: "ok", id: eventLog.length });
  } catch (err) {
    console.error("[TRACK ERROR]", err.message);
    return res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/events", (req, res) => {
  const limit = parseInt(req.query.limit) || 100;
  res.json({ count: eventLog.length, events: eventLog.slice(-limit).reverse() });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy", events_captured: eventLog.length, uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`Glow Tracking API on http://localhost:${PORT}`);
  console.log(`Forwarding events to NiFi at ${NIFI_URL}`);
});