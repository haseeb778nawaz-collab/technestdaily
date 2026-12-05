# TechNest Daily — Vercel-ready content website

A responsive Next.js 16 starter publication for practical technology tutorials, AI explainers, Android help, Windows fixes, and digital productivity.

## Run locally

```bash
bun install
bun run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Create a new GitHub repository and upload this project.
2. Import the repository in Vercel.
3. Framework preset: Next.js. Build command: `bun run build` (or leave the default).
4. Deploy.
5. Add your production domain in `NEXT_PUBLIC_SITE_URL`, e.g. `https://yourdomain.com`, then redeploy.

## Add / edit articles

Edit `lib/posts.ts`. Each post has a unique `slug`, title, excerpt, category, date, reading time, image URL, intro, and sections. New articles are automatically included in the homepage listing and statically generated at `/blog/[slug]`.

Replace the sample starter articles with original, fact-checked content before launch. Update dates and claims as needed.

## Adsterra integration

Ad placeholders are already placed:
- Homepage: in-content banner area.
- Article: in-content native ad after the second section.
- Article: sidebar ad on desktop.

After Adsterra approves your domain and provides an ad unit:
1. Open `components/ad-slot.tsx`.
2. Replace the placeholder area with the exact Adsterra code snippet for the selected placement. If Adsterra gives different scripts for different ad units, create separate components/slots and paste each exact code in the intended location.
3. Follow Adsterra's own instructions about script placement. Do not paste a script into a random location or use a generic third-party script.
4. Test on desktop and mobile. Keep ads clearly distinguishable from editorial content and avoid excessive placements.

Do not use your own ad links for artificial clicks, incentivized clicks, or misleading buttons. Never ask visitors to click ads.

## Before publishing

- Replace the example contact email in `app/contact/page.tsx`.
- Review and customize the privacy policy to match the actual analytics, advertising, cookies, and data processing you use.
- Add a real favicon, social preview image, and a custom domain.
- Add a sitemap and robots policy after choosing the final domain.
- Publish useful, original articles and cite primary/official sources for technical instructions.
- Verify every external image license and replace images with properly licensed assets if needed.

## Notes

This project does not include Adsterra credentials or ad codes. The ad areas are integration points only; no ads run until you add the code issued in your publisher dashboard. The sample articles are starter content and should be reviewed and expanded before you rely on the site for search traffic or monetization.
