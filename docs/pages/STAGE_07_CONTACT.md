# Stage 07 Baseline - /contact (MGS Codec 2-Panel Comms Terminal)

**File:** `src/app/contact/page.jsx`  
**Backend:** `src/app/api/contact/route.js` (already built with honeypot, validation, Web3Forms & webhook support, and honest `503` fallback)

## 1. What Stage 7 Delivers
- **Left Panel (Codec Business Card):** Live `FREQ 140.85 // ONLINE` readout, 1-tap **Instant WhatsApp DM**, **Instant Instagram DM**, **Email + 1-tap Copy**, Karachi PKT working hours, and meeting rule.
- **Right Panel (Minimal Brief Form):** `Who you are`, `Your Email`, `Query Type`, `Message`, plus a hidden spam honeypot (`company`) matching `route.js`.
- **Honest Delivery Handling:** Posts to `/api/contact` first, checks `NEXT_PUBLIC_WEB3FORMS_KEY` second, and if unconfigured shows both a pre-filled `mailto:` link and a 1-tap WhatsApp fallback. Never fakes delivery.

## 2. How to Activate Live Email Delivery (2 Minutes)
1. Get a free key at `web3forms.com` for `abdulhadi.45879@gmail.com`.
2. Add `WEB3FORMS_ACCESS_KEY=your_key` to `.env.local` (and your production host's environment variables).
3. Optional: add `CONTACT_WEBHOOK_URL=your_discord_or_telegram_webhook` for instant phone pings.
