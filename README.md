# Shravani Patil — Personal Portfolio

A modern, customizable, editorial-inspired personal portfolio website featuring curated pastel themes (**Blush Elegance**, **Lavender Dream**, **Minimal Luxe**), light/dark modes, responsive layouts, interactive project case studies, and a live studio customizer.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion (`prefers-reduced-motion` aware)
- **Icons:** Lucide React & custom SVG icons
- **Standalone Option:** `premium-aesthetic-portfolio.html` (single-file version)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build
```

On Windows PowerShell (if `npm.ps1` is restricted by execution policy), use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

## Customization

- **Centralized Config:** Edit `src/config/portfolio.ts` to update personal info, bio, skills, projects, education, experience/achievements, and default theme settings.
- **Live Studio Customizer:** Click **Customize** in the top navigation bar to preview themes, light/dark mode, custom colors, font pairings, section visibility, and section order in real time.

## GitHub Pages Deployment

This repository includes `.github/workflows/deploy.yml` to automatically build and deploy the `dist/` bundle to GitHub Pages on every push to `main`:

1. Push the `main` branch to GitHub.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Once the workflow completes, your site will be live at `https://shravanip01.github.io/portfolio_Shravni/`.
