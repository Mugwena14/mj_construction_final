# MJ Construction demo

Independent construction adaptation of the Elite Designs layout. Elite's source and assets remain in the parent project; this directory contains its own application and configuration.

## Local preview

With the parent project's existing dependencies, run from this directory:

```sh
npm run dev -- --port 5174
```

For a standalone checkout, install dependencies using the included pnpm lockfile first:

```sh
corepack pnpm@10.28.2 install --frozen-lockfile
npm run dev
```

No build has been run, at the user's request. Visual/browser verification remains pending. When the UI is approved, build with `npm run build` and deploy `dist` as a separate site. Do not deploy the parent Elite project with this client's branding.

The home section fills the viewport and reaches the screen edges. The navigation overlays the house without a background panel or backdrop blur. A gold headline accent and primary quote/secondary project actions sit at the bottom of the hero. At narrower widths the photo uses `object-fit: contain` to keep the front elevation visible. The reference-based MJ logo appears in the header, footer and browser tab. The local dev server serves the updated modules; a production build has not been run. Browser automation was denied access to Chrome, so visual and interaction checks are still pending.

## Content and imagery

- Company copy comes from the supplied MJ Construction reference: quality workmanship, complete building solutions, budget options and applicable flexible payment arrangements, documented terms, communication, finishing, and customer focus.
- Service area: Pretoria, Centurion and surrounding areas.
- Front-elevation house hero; narrow screens keep the whole façade visible within the full-screen home section.
- ImageGen-prepared assets based on supplied screenshots; these are illustrative demo reconstructions, not original untouched project photos. See `docs/image-prompts.md`.
- The logo is recreated from the supplied reference: gold M, silver j, roofline and building frame, and PREFAB CONSTRUCTION lettering. The version without a backing is `public/images/mj-logo-transparent.png`.
- Enquiry buttons open a modal form for full name, phone number, WhatsApp number (with a same-as-phone checkbox), and project location. Required fields and phone formats are validated by the browser. Continue on WhatsApp opens a prepared enquiry to 075 969 2751; the visitor sends it there. There is no server-side submission or booking confirmation.
- Footer contact buttons use the supplied number 075 969 2751 (`tel:+27759692751`, `https://wa.me/27759692751`) and TikTok profile `https://www.tiktok.com/@mj.construction0`.
- On screens up to 760px, commitment cards stack vertically and service graphics retain their own space above the service copy.
- No invented testimonials, project locations, professional registrations or company statistics.
- This directory is a separate Git repository on `main`, connected to `https://github.com/Mugwena14/mj_construction.git`. No hosted deployment has been created.
