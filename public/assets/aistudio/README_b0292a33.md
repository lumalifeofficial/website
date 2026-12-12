<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/7944dcbf-4190-4480-ba8f-0ca223cc8cd1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Vercel deployment note
- The homepage hero brand visual is stored at `public/lumaa-brand-hero.webp`.
- The `esbuild` devDependency is set to `^0.28.2` to satisfy the Vite 8 peer dependency shown in the deployment log.
