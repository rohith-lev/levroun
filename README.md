# Levroun India

The Next.js App Router site for [Levroun India Private Limited](https://www.levroun.com). Public pages include four technology services, six creative services, regional guides, leadership, portfolio and project enquiries. The CMS uses MongoDB and NextAuth.

## Development

Use Node 24 with npm. Install locked packages with `npm ci`. Keep credentials in the ignored `.env.local` file or in the relevant Vercel environment. Use a separate test database locally.

| Setting | Purpose |
| --- | --- |
| MONGODB_URI | MongoDB connection string with a database name |
| NEXTAUTH_URL | Origin of the running app. Production uses `https://www.levroun.com` |
| NEXTAUTH_SECRET | Long random session secret |
| ADMIN_EMAIL and ADMIN_PASSWORD | Server-only administrator sign-in |
| ALLOW_LOCAL_MONGO | Set to `true` only for a local production-mode test with an isolated loopback database |
| GOOGLE_PLACES_KEY | Optional server-side Places API key. Save the matching Google Place ID in the CMS. The site falls back to requesting references when reviews are unavailable. |
| GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION | Optional verification codes from the property owner |
| NEXT_PUBLIC_GTM_ID | Optional approved Google Tag Manager container |
| PIP_GATEWAY | Set to `off` to disable hosted planning questions. Local knowledge and enquiry collection still work. |
| PIP_MODEL_URL, PIP_MODEL_NAME and PIP_MODEL_API_KEY | Optional approved OpenAI-compatible endpoint. Review the provider's privacy terms before enabling. |

Run `npm run dev`. Open `/admin/login` to manage page content, service portfolios, approved evidence, Pip knowledge and enquiries. Keep only approved client materials and claims on public pages. Use hosted video links for large files. The image credits and licence references are in `photo-sources.txt`.

## Release

1. Run `npm run lint`, `npm run build` and `npm run typecheck`.
2. Run `npm run verify:release` on the compiled build with the intended environment. Vercel runs this after the build. It checks private route protection, admin sign-in, MongoDB, CMS, Pip answers, the two enquiry sources and the sitemap. It creates two uniquely identified synthetic enquiries, tests duplicate submissions and deletes only those records. Never point a developer test at client data.
3. Validate the canonical host, `/robots.txt`, `/sitemap.xml`, `/admin/login` and `/quote` after deployment. Keep the previous deployment available for rollback. Submit the canonical sitemap to the verified property in Google Search Console.
4. Review Search Console by city and service and compare the results with actual enquiries. Keep legacy redirects in `src/data/legacy.json` when changing public routes.

The hosted assistant uses approved knowledge for facts. With Vercel's built-in gateway enabled, only fixed topic and goal labels can be used to generate an optional follow-up question. The guide works without a model response. Submitting a Pip enquiry requires a separate review and confirmation.
