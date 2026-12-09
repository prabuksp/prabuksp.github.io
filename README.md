# Prabu K — Portfolio

Next.js (static export) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Customise

- All content lives in `src/lib/data.ts` (roles, projects, case studies, experience, blog).
- Amber **Placeholder** boxes in the case studies mark details only you can add; replace each `ph("...")` entry in `data.ts` with real text.
- Resumes are in `public/resumes/` (one per role view).
- `?role=platform|cloud|agentic|forward` on the URL preselects a role view, e.g. for tailored applications.

## Contact form

Without configuration the form opens the visitor's email app (mailto). To send straight from the site,
create a Formspree (or compatible) endpoint and set `NEXT_PUBLIC_FORM_ENDPOINT` at build time.

## Deploy (HTTPS)

Every host below serves HTTPS automatically. Build command `npm run build`, output directory `out`
(Vercel detects Next.js and needs no settings; Netlify and Cloudflare Pages: publish dir `out`).
Set `NEXT_PUBLIC_SITE_URL` to the final URL so canonical links, the sitemap and Open Graph tags are correct.

### GitHub Pages (optional)

Push to `main`; `.github/workflows/deploy.yml` builds and publishes. Enable it once under
**Settings → Pages → Source: GitHub Actions**. A repo named `<user>.github.io` is served at the root;
any other repo name is served under `/<repo>` (the workflow sets the base path automatically).
For a custom domain, add it under Pages settings and enable **Enforce HTTPS**.
