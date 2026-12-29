# Mahankali Paripurna Laxmi — Engineering Portfolio

A responsive robotics-inspired dark-theme React + Vite portfolio, ready to deploy on Vercel.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Build check

```bash
npm run build
```

## Deploy to Vercel (free)

### Option A — GitHub (recommended)
1. Create a new **public** GitHub repository, for example `paripurna-portfolio`.
2. Upload all files and folders from this project to the repository (do not upload the ZIP itself as the only file).
3. Sign in at https://vercel.com using **Continue with GitHub**.
4. Choose **Add New → Project**, then import `paripurna-portfolio`.
5. Keep the detected settings:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
6. Select **Deploy**. Vercel will provide a free `*.vercel.app` address.

### Option B — Vercel CLI
Run `npm install`, then `npm run build`, then `npx vercel` and follow the prompts. Use `npx vercel --prod` when ready to publish the production deployment.

## Personal details to verify before publishing

- Confirm the GitHub profile URL in `src/main.jsx` (`GITHUB` constant). The current value is based on the username visible in the supplied screenshot.
- Confirm that you want your university email address publicly displayed.
- Add project repository links and project screenshots when those repositories/assets are ready.
- Add a downloadable resume by placing your PDF in `public/` and adding a link in the hero or contact area.
- The warehouse project is labelled **IN PROGRESS** and does not claim completed D* Lite or energy measurements.
- The NEXUS-AI description identifies its dataset as synthetic simulation data.

## Edit content

Most portfolio text is in `src/main.jsx`. Update the constants near the top for GitHub, LinkedIn and email, then edit the project, skills, experience or research sections as needed.
