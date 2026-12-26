# Wedding invitation

[View the invitation](https://wedding-zeta-gules.vercel.app)

A single-page invitation in Russian. Guests can check the countdown, browse the wedding schedule, find the venue on a map and RSVP. The hosts receive responses in Telegram.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS · Framer Motion**

## How it works

- [Page layout](app/page.tsx) combines the invitation sections with animated transitions.
- [RSVP form](components/sections/RSVPSection.tsx) uses React Hook Form and posts guest responses to `/api/rsvp`.
- [API route](app/api/rsvp/route.ts) validates each response with Zod and sends a formatted message through the Telegram Bot API.

## Run locally

Use Node.js 20.9 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` to check the code and `npm run build` to create a production build.

## Test RSVP delivery

Set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` in `.env.local` and restart the development server. Use a test chat and fictional guest details. Submit the form and check that the message arrives in Telegram.

If either variable is missing, the server logs the guest response and skips delivery. The form can also report success after a Telegram delivery failure. Check the destination chat before sharing the invitation with guests.
