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

The source resume and the brief differ: the resume lists two projects and does not document LIC, DecisionForge, or research metrics. LIC and DecisionForge details are supplied by the owner. No public DecisionForge repository was verified. ATLAS is collaborative; its current README describes a different scope from the resume. BlockTrust's README documents Sepolia but does not verify IPFS. IEEE publication: https://doi.org/10.1109/ETCOM66606.2025.11436281. Certificate links require third-party access; credential details were not independently verified.
