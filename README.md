# Interview Timeline Webapp

Next.js + Tailwind scaffold for a role-based interview timeline & notification system.

## Quick start

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

Admin: `/admin`
Full timeline (총괄): `/full-timeline`

Notes:
- Upload Excel/CSV via admin page.
- Service worker and push scaffolding included in `public/sw.js`. For production push, implement server-side push with VAPID keys.
