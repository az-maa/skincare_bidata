# 🌸 Glow — Skincare E-Commerce + Tracking System

A production-quality skincare e-commerce site with a full user behavior tracking pipeline. Built with React (Vite) + Node.js/Express.

---

## 🗂 Project Structure

```
glow-skincare/
├── frontend/                   # React (Vite) app
│   └── src/
│       ├── components/
│       │   ├── Navbar.jsx       # Sticky nav with cart badge
│       │   ├── ProductCard.jsx  # Reusable product card
│       │   └── Toast.jsx        # Notification toast + hook
│       ├── context/
│       │   └── CartContext.jsx  # Cart state (useReducer)
│       ├── data/
│       │   └── products.js      # 8 realistic mock products
│       ├── hooks/
│       │   └── useTracking.js   # 🎯 Core tracking hook
│       ├── pages/
│       │   ├── Home.jsx         # Hero + categories + featured
│       │   ├── Products.jsx     # Full grid + filters + search
│       │   ├── ProductDetail.jsx# Detail view + related
│       │   └── Cart.jsx         # Cart + summary + checkout
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css            # Full design system
│
└── backend/                    # Node.js + Express
    └── server.js               # POST /track, GET /events, GET /health
```

---

## 🚀 Quick Start

### 1. Backend (Terminal 1)

```bash
cd glow-skincare/backend
npm install
npm start
# → Running on http://localhost:3000
```

### 2. Frontend (Terminal 2)

```bash
cd glow-skincare/frontend
npm install
npm run dev
# → Running on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## 🧠 Tracking System

### Hook: `useTracking()`

Used inside any component with React Router context:

```js
const { trackEvent } = useTracking();
trackEvent("button_click", { button: "hero_shop_now" });
```

### Auto-tracked events (no setup needed):
| Event | Trigger |
|-------|---------|
| `page_view` | Every route change |
| `page_exit` | Leaving a route |
| `time_spent_seconds` | Sent with `page_exit` |
| `max_scroll_depth_pct` | Sent with `page_exit` |

### Manual events implemented:
| Event | Where |
|-------|-------|
| `nav_click` | Navbar links |
| `product_click` | Product card clicks |
| `product_view` | Product detail mount |
| `add_to_cart` | Add to Cart button |
| `remove_from_cart` | Cart remove button |
| `cart_qty_change` | Qty ± buttons |
| `checkout_start` | Checkout button |
| `filter_click` | Category pills |
| `search` | Search input |
| `button_click` | Hero CTA, share, save |
| `category_click` | Home category grid |

### Event payload format:
```json
{
  "user_id": "user_1718123456789_abc1234",
  "event_type": "add_to_cart",
  "page": "/products/1",
  "timestamp": "2024-06-12T10:23:45.123Z",
  "metadata": {
    "product_id": 1,
    "product_name": "Rose Quartz Serum",
    "product_price": 42,
    "product_category": "serums",
    "screen_width": 1440,
    "user_agent": "Mozilla/5.0..."
  }
}
```

---

## ⚙️ Backend API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/track` | Receive and log an event |
| `GET` | `/events?limit=50` | View captured events |
| `GET` | `/health` | Server health check |

---

## 🔌 Connecting to Apache NiFi / S3

In `backend/server.js`, the `POST /track` handler has placeholder comments:

```js
// NiFi: forward to NiFi HTTP processor
// await fetch("http://nifi-host:8080/contentListener", { ... });

// S3: use AWS SDK
// await s3.send(new PutObjectCommand({ Bucket: "events", Key: `...`, Body: JSON.stringify(enriched) }));
```

Just uncomment and configure the appropriate integration.

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--blush` | `#f8c8dc` |
| `--lavender` | `#e6ccff` |
| `--cream` | `#fff7f0` |
| `--green` | `#d8f3dc` |
| Fonts | Playfair Display (headings) + Nunito (body) |
| Radius | 12px – 32px |
| Shadows | Soft pink-tinted diffused |

---

## 📦 Tech Stack

- **Frontend**: React 18, Vite, React Router v6
- **Backend**: Node.js, Express 4, CORS
- **Styling**: Pure CSS with CSS variables (no UI framework)
- **State**: React Context + useReducer (no Redux)
- **Tracking**: Custom `useTracking` hook + `keepalive` fetch
