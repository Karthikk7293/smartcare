# Smart Care

A responsive home appliance service website built with **Next.js 16 App Router, React 19 and TypeScript**. The design follows the supplied Smart Care logo: navy, service blue and white, with the tagline **Smart service. Better care.** It uses self-hosted Manrope typography, coordinated appliance illustrations, a line-art repair crew and a custom home photograph.

## Run locally

Use Node.js 22 or newer; Node 24 is recommended.

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. To run a production build:

```bash
npm run build
npm start
```

## Included

- Responsive homepage, mobile navigation, accessible booking dialog and keyboard focus handling.
- A scroll-driven homepage story: one panel per service, overlapping as they scroll, with each service's details beside a line-art scene. As a panel passes, two technicians walk in from the screen edge and repair that appliance: kneeling at the washer, climbing a ladder to the AC, testing the microwave, swapping the purifier filter, then celebrating. On phones each scene sits below its text. Visitors who prefer reduced motion see each repair already finished. The homepage is only this story; how Smart Care works (our promises, the three steps, service area, Instagram, care guides and FAQ) is on `/how-we-work`.
- Six individual appliance service pages with unique content and service metadata.
- About, contact, Instagram work gallery, appliance care guides, privacy and service information pages.
- Validated booking endpoint with consent, honeypot, body-size limit, origin validation, request throttling, delivery timeout and idempotency key.
- Optional WhatsApp request handoff, click-to-call, email and map links using real business details.
- Server-side Instagram video feed, 15-minute cache revalidation, video carousels, older-post pagination and click-to-play video.
- Canonical metadata, social preview image, sitemap, robots rules, service and breadcrumb structured data, and conditional local business structured data.
- Optimised local WebP artwork and self-hosted fonts; no advertising trackers or analytics added.
- Unit, integration and desktop/mobile browser tests.

## Add the real business details

Business details are configured in `.env.local` or your hosting environment, using `.env.example` as a guide. The owner-confirmed defaults are **Koduvayur town, Palakkad district, Kerala, India**, with **Koduvayur** as the service area. Palakkad is location context, not a claim of district-wide coverage. Set the actual phone, full international WhatsApp number, email, public business address and opening hours. Empty contact and address details are omitted. No ratings, reviews, service history, warranty period or manufacturer authorisation have been invented.

The original supplied logo is saved unchanged at `public/brand/smart-care-logo.png` and displayed through `src/components/logo.tsx`. CSS clips the outer white padding for the header and footer; the source image is preserved. `src/app/icon.svg` is a simplified house-and-appliance favicon matching the logo. The social preview in `src/app/opengraph-image.tsx` uses the original logo and brand colours.

Restart development, or rebuild/redeploy production, after changing business details. Static pages and shared layout configuration are evaluated at build time.

## Receive booking requests

Set `BOOKING_WEBHOOK_URL` to an **HTTPS endpoint you control**, and `BOOKING_WEBHOOK_SECRET` to its secret. The website sends a JSON `POST` with:

```text
Authorization: Bearer <your secret>
Idempotency-Key: <request UUID>
```

Payload: `requestId`, `reference`, `name`, `phone`, `service`, `area`, `date`, `issue`, `consent`, `receivedAt`, `source`, and `status: "requested"`.

The receiver must authenticate requests, validate the payload, **persist them durably before returning 2xx**, and deduplicate by request ID. Use an existing CRM, a properly configured automation, or a backend connected to a database. The public website does not expose an unauthenticated customer-data dashboard. No booking data is written to an ephemeral server filesystem.

The form displays success only after the receiver acknowledges the request. A successful request is still subject to a human confirming the visit and charges. For a timeout, the form retains its request ID so a retry can be deduplicated.

If a webhook is absent but `BUSINESS_WHATSAPP` is set, the form prepares a WhatsApp message for the customer to send. If neither is set, it clearly states that booking is opening soon and disables submission. No request is silently discarded or shown as a confirmed appointment.

For serverless or multiple instances, configure both `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared rate limits. The fallback is per-process only. Configure your host's trusted proxy to overwrite `x-forwarded-for`, and use its edge/WAF rate limits. A configured Redis failure blocks delivery rather than bypassing the limit.

## Connect Instagram

Use Meta's **Instagram API with Instagram Login** for the service account, which must be a professional Business or Creator account. This is not the retired Basic Display API. Create a Meta developer app, connect the business account, grant the required `instagram_business_basic` access, and obtain an Instagram user ID and suitable access token. App access/review requirements depend on account ownership and Meta app configuration.

Set these server-only environment variables:

```text
INSTAGRAM_USERNAME=your_actual_handle
INSTAGRAM_USER_ID=your_numeric_account_id
INSTAGRAM_ACCESS_TOKEN=your_token
INSTAGRAM_API_VERSION=v25.0
```

Never put a token in a `NEXT_PUBLIC_` variable, source control or browser code. The server calls `graph.instagram.com`, normalises supported videos and video children in carousel posts, and sends only public media fields to the browser. New posts are picked up through demand-driven cache revalidation after 15 minutes; an idle site refreshes when next visited. Older posts are available on `/our-work` through **More from our workbench**. The feed scans up to five pages per request to skip photo-only posts, then preserves the cursor for further pagination.

Token expiry, revoked permissions and Meta outages produce a graceful fallback. Arrange token refresh/renewal using Meta's supported process before the token expires; automated credential renewal is not configured here. After changing credentials or the account, redeploy to refresh static initial state. Instagram thumbnail requests go to Meta when displayed; the full video loads only after a visitor presses play. No fabricated Reels are shown when an account is disconnected.

Official references: [Meta Instagram API documentation](https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/) and [Meta's official API collection](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api).

## Launch and SEO

The site includes local page titles and descriptions, a service-area page, unique appliance fault information and FAQs, links between repair pages and care guides, canonical URLs, and shared business/website structured data. Service and breadcrumb markup identify individual repair pages. Care guides have descriptive headings, article metadata, a visible publisher and an explicit update date. Update a guide's `updatedAt` in `src/lib/content.ts` only when its content changes; the sitemap uses that date rather than the time of every build. Next's local font loader preloads the self-hosted variable font and adjusts fallback metrics.

Business markup remains `Organization` until a real street address is supplied. Only add a publicly listed business address; do not invent an address or expose a private home address just for structured data. The website links the Google Business Profile when `BUSINESS_GOOGLE_PROFILE_URL` is supplied. FAQs remain useful on-page answers without promising FAQ rich results.

1. Add the real domain to `SITE_URL` (HTTPS, without a path, query or custom port), contact details and any additional confirmed service areas. Koduvayur and the supplied logo are already configured.
2. Configure booking delivery or WhatsApp and test a real request with the business owner. Connect Instagram and check current account videos. These external integrations have been tested with mocks, not a real business account or receiver.
3. Review business copy, offered appliances, repair process, warranty statements and privacy/service information against actual operations.
4. Deploy to a Node-compatible Next.js host with the environment variables. Static export alone cannot run the booking and Instagram APIs. Connect the domain and enable HTTPS.
5. Set `ALLOW_INDEXING=true`, rebuild and deploy. Until both a real HTTPS domain and this flag are present, pages deliberately use `noindex, nofollow`, robots disallows crawling, and the sitemap is empty. Vercel and Netlify preview environments stay non-indexable even when they inherit production variables. APIs return `X-Robots-Tag: noindex, nofollow`. Keep indexing disabled on other staging hosts.
6. Verify Google Search Console with `GOOGLE_SITE_VERIFICATION`, submit `/sitemap.xml`, validate structured data and check indexing. Create/verify an accurate Google Business Profile with consistent contact and location details.
7. Publish real service videos, useful local content and genuine customer reviews over time. There are no fabricated reviews or aggregate rating markup in this project.

Run `npm run seo:check` before launch. It reads the production env-file configuration and reports missing setup without displaying credentials. Exit code 1 means required launch settings are incomplete, which is expected for the current local preview. The command does not verify domain ownership, live indexing, Business Profile verification or ranking positions. After launch, use Search Console URL inspection for the homepage and service pages, submit the sitemap, and monitor searches and enquiries for Koduvayur. Keep the name, phone, hours and service area consistent with the verified Google Business Profile.

Technical SEO makes the site crawlable and understandable; it cannot guarantee first-place rankings or rich results. Google's local results depend mainly on relevance, distance and prominence. See [Google's local ranking guidance](https://support.google.com/business/answer/7091?hl=en) and [local business structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business).

## Verify

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The browser suite targets the unconfigured preview, so run it without production integration credentials. For the Chrome installed in this workspace:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/opt/google/chrome/chrome npm run test:e2e
```

Integration tests mock network calls. They cover successful webhook acknowledgement, failed delivery, retry identifiers, Instagram pagination past photo posts and expired tokens. The browser suite covers navigation, mobile overflow, image loading, keyboard dialog behaviour, the honest unconfigured booking state, FAQs, service content, metadata and API validation.

## Main files

| File                                     | Purpose                                       |
| ---------------------------------------- | --------------------------------------------- |
| `src/app/page.tsx`                       | Homepage                                      |
| `src/app/how-we-work/page.tsx`           | How we work: promises, steps, area and FAQ    |
| `src/components/repair-story.tsx`        | Homepage story panels: text beside each scene |
| `src/components/repair-scene.tsx`        | Story rooms, appliances and repair effects    |
| `src/components/repair-crew.tsx`         | The two line-art technicians and their tools  |
| `src/components/repair-story-motion.tsx` | Plays each scene as its panel scrolls past    |
| `src/lib/story-motion.ts`                | Scroll position and the crew's choreography   |
| `src/app/globals.css`                    | Responsive design                             |
| `src/lib/content.ts`                     | Services, FAQs and care guides                |
| `src/lib/service-content.ts`             | Appliance-specific assessment advice and FAQs |
| `src/lib/site.ts`                        | Business configuration                        |
| `src/components/booking-provider.tsx`    | Booking dialog and WhatsApp handoff           |
| `src/app/api/bookings/route.ts`          | Validated booking delivery                    |
| `src/lib/instagram.ts`                   | Server-only Instagram API connection          |
| `src/components/instagram-feed.tsx`      | Video player, pagination and fallback         |
| `src/lib/seo.ts`                         | Metadata and structured data helpers          |
| `src/lib/seo-config.ts`                  | Domain and preview indexing checks            |
| `scripts/check-seo.ts`                   | SEO launch configuration report               |
| `docs/ASSETS.md`                         | Generated image provenance and exact prompt   |

The domain, business details, live Instagram credentials and booking receiver remain to be supplied before public launch.
