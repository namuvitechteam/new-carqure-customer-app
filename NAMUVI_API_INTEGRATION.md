# CarQure Website — API Integration Guide for Namuvi

This is a frontend-only React SPA (Vite + TypeScript). It currently runs entirely on
mock data so the client could review and approve the design without waiting on the
backend. Every place the frontend needs live data or needs to submit data to a
server goes through **one single file**:

```
src/api/client.ts
```

Nothing else in the codebase calls `fetch` directly. To integrate, you only need to
implement the 3 endpoints below and hand us a base URL — the frontend team makes a
one-line change to point at them.

## How the switch-over works

`src/api/client.ts` has a flag at the top:

```ts
const USE_MOCK = true
const BASE_URL = import.meta.env.VITE_NAMUVI_BASE_URL || ''
```

Once your endpoints are live, the frontend team will:
1. Set `USE_MOCK = false`.
2. Add `VITE_NAMUVI_BASE_URL=https://your-api-host.example.com` to a `.env` file at build time.
3. Rebuild (`npm run build`) and redeploy.

No other code changes needed on our side, provided your responses match the shapes below.

## What we need from you

| Item | Notes |
|---|---|
| Base URL(s) | Separate values for dev / staging / prod, e.g. `https://api-dev.carqure.com`, `https://api.carqure.com` |
| Auth mechanism | If these endpoints require an API key or token, tell us the header name/format. Currently the frontend assumes these are public, unauthenticated endpoints (no login flow exists on this site). |
| CORS allow-list | Must allow the deployed site's origin, plus `http://localhost:5173` for local development. See "CORS" below. |
| Postman/Swagger collection | If one exists already, share it — makes verification faster on both sides. |

## Endpoints

### 1. `GET /services`

Returns the full services catalog (currently 16 services, hardcoded in
`src/data/services.ts` as a placeholder). Response must be a JSON array of objects
matching this shape:

```ts
interface ServiceItem {
  id: string            // unique slug-safe id, e.g. "car-ac-service"
  title: string          // "Car AC Service"
  slug: string           // used in the URL: /services/{slug} — must be URL-safe
  category: string       // one of: "Service & Repair" | "Body & Paint" | "Detailing & Spa" | "AMC Plans"
  description: string    // one-line summary shown on service cards
  hero: string            // longer description shown on the service's own page
  details: string[]      // 3-4 short bullet points, "what's included"
  price: number           // current price in INR, e.g. 1699
  strikePrice: number     // original/"market" price shown struck-through, e.g. 2124
}
```

> Note: the frontend also needs an **icon** per service (a Lottie animation), but
> those are bundled locally as static assets and are matched to services by `id` on
> our side — you do not need to provide icon data. If new services are added, tell
> us and we'll map an icon during the next release; don't worry about this field.

Example response:

```json
[
  {
    "id": "car-ac-service",
    "title": "Car AC Service",
    "slug": "car_ac_service",
    "category": "Service & Repair",
    "description": "Full AC diagnostics, gas top-up and leak checks for cool comfort.",
    "hero": "Beat the Chennai heat — full AC leak test, gas top-up and condenser & filter cleaning.",
    "details": ["AC leak test", "Gas top-up", "Condenser cleaning", "Filter cleaning"],
    "price": 1699,
    "strikePrice": 2124
  }
]
```

The full current list of 16 services/prices/categories is in `src/data/services.ts`
in this repo — treat it as the reference for what to seed initially, not as a fixed
requirement (you're the source of truth for pricing going forward).

### 2. `GET /faq`

Returns the FAQ list shown on the homepage.

```ts
interface FaqItem {
  q: string   // question
  a: string   // answer
}
```

```json
[
  { "q": "How much does it cost?", "a": "Pricing depends on the service and your vehicle..." }
]
```

Current placeholder content is in `src/mocks/faq.json`.

### 3. `POST /bookings`

Submitted whenever a customer fills out any "Book Now" form on the site (there are
several entry points — hero, service cards, service detail pages, the "confused?"
callback form — they all call the same function).

Request body:

```ts
interface BookingPayload {
  name: string
  phone: string
  carBrand: string          // free text from a fixed dropdown list (Maruti Suzuki, Hyundai, Tata, etc. — see CAR_BRANDS in src/booking/BookingForm.tsx)
  vehicleNumber?: string     // optional, user-entered, not validated client-side
  service?: string           // the service title the user was looking at when they booked, e.g. "Car AC Service" — absent if they booked from the general/homepage form
}
```

```json
{
  "name": "Arun Kumar",
  "phone": "+91 98765 43210",
  "carBrand": "Hyundai",
  "vehicleNumber": "TN 01 AB 1234",
  "service": "Car AC Service"
}
```

Expected response: `200 OK` with `{ "ok": true }` on success. The frontend shows a
generic "we'll call you shortly" confirmation regardless of response body detail, so
if you want to return a booking ID or reference number for future use, that's fine —
just make sure to return `ok: true` (or we can adjust to whatever your success
shape is; tell us and we'll match it).

There is currently **no booking status / tracking page** on the site and **no login
flow** — this form is a one-way lead-capture into your system. If you want us to
build a status-tracking view later, that's a separate scope conversation.

## CORS

Your API needs to allow cross-origin requests from:
- The production/staging domain(s) this site is deployed to (confirm exact domain
  with us once DNS is finalized)
- `http://localhost:5173` (frontend local dev)
- `http://localhost:4173` (frontend local preview builds)

Standard `Access-Control-Allow-Origin` + `Access-Control-Allow-Methods: GET, POST` +
`Access-Control-Allow-Headers: Content-Type` should cover it. No credentials/cookies
are sent with these requests.

## Things intentionally out of scope for this integration

These were discussed early in the project but did not make it into the final build,
so please don't block on them:
- No service-area / city availability check (the FAQ just says "contact us to check availability")
- No booking status/tracking UI
- No user accounts or login
- Car brand list is a static hardcoded dropdown on the frontend, not API-driven

## Reference contacts on the site (for context, not something you need to build)

- Support phone shown across the site: **+91 94455 94488**
- Support email: **support@carqure.com**

## Verifying your integration

Once your endpoints are live in a dev/staging environment:
1. We'll flip `USE_MOCK = false` and point `VITE_NAMUVI_BASE_URL` at your staging URL locally.
2. We'll confirm all three endpoints render/submit correctly end-to-end (services grid populates, FAQ accordion populates, a test booking submission reaches your system).
3. Once confirmed, we rebuild and redeploy to the live site.

Happy to hop on a call to walk through this if useful.
