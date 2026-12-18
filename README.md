# Aditya Raman — Portfolio

Next.js App Router portfolio. Requires Node 20.9+.

## Local development

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` before deployment.

## Content

Edit `lib/data.ts` for profile links, projects, skills and certifications. The phone display is disabled by default. Replace `public/aditya-raman-resume.pdf` only with a reviewed, redacted PDF; never copy the original private resume into this repository. Project visuals are illustrations, not real analytics.

## Deploy

Import the repository into Vercel on the free tier. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin, then redeploy so canonical URLs and sitemap use the production domain. `GITHUB_TOKEN` is optional and server-only. Connect a custom domain later in Vercel's project settings and follow its DNS instructions.

## Verification notes

The latest source resume is kept outside the repository. The public PDF is redacted to remove the phone number and telephone link. LIC, DecisionForge and reported research figures appear in that resume. The DecisionForge repository and demo are not currently available; placeholders in `lib/data.ts` make them easy to add. ATLAS is collaborative and its current public README describes a different scope from the resume. BlockTrust's README documents Sepolia but does not independently verify IPFS. IEEE publication: https://doi.org/10.1109/ETCOM66606.2025.11436281. Certificate URLs supplied in the resume returned 404 to unauthenticated automated checks. LinkedIn, LeetCode and IEEE restricted automated requests.

The GitHub card uses a cached server endpoint with a graceful fallback; `GITHUB_TOKEN` is optional and must remain server-only. To update project content, edit `lib/data.ts`; update preview interaction data in `components/showcase.tsx`. Configure `NEXT_PUBLIC_SITE_URL` to the production origin for canonical metadata and the sitemap. If omitted, Vercel's production domain is used when available.

## Engineering Playground

Widget metadata lives in `lib/widgets/registry.ts`, which drives the catalog, command menu and sitemap. Add a uniquely named widget component under `components/widgets`, register its metadata, and add a dynamic import and matching case to `components/playground/widget-loader.tsx`. Keep simulation assumptions visible, provide keyboard-accessible controls and reset behavior, and extend `tests/playground.mjs`. Widget routes are `/playground/<id>`.

The assistant uses predefined responses and the portfolio data; it does not call an AI service. The customer and readiness widgets are deterministic illustrations. Credential hashes use browser SHA-256, but the ledger is local and simulated. The algorithm visualizer is used instead of arbitrary JavaScript execution.
