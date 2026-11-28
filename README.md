# MD Samiul Islam — Portfolio Website

A frontend-only static portfolio website for **MD Samiul Islam** (Marketing & MIS, Client Servicing at Grey Advertising Bangladesh Ltd, 3D Product Visualization, and Bengali AI Data Annotation), inspired by the layout, dual light/dark theme system, and condensed editorial typography of Portavia, and configured for zero-backend static hosting on **Render**.

## Pages

- `/` (`index.html`) — Hero, Services Accordion, About & Animated KPIs, Sticky Featured Work Cards, Separate Sections (3D Environment Design, 3D Product Visualization Reels, 3D Game Asset, Power BI Dashboard, Certifications), and Indigo Footer
- `/about` (`about.html`) — Full CV, Work Experience, Education, Certifications, 6 Skill Groups, Achievements, Volunteering, Languages, and Verified References
- `/projects` (`projects.html`) — Agency & AI Case Studies, 3D Environment Design, 3D Product Visualization Reels, 3D Game Asset, Power BI Dashboard, Certifications, and Business Case Competitions
- `/insights` (`insights.html`) — Case Notes & Article Reader Modal

## Replacing the Portrait Image

The site ships with a clean SVG portrait placeholder (`public/images/portrait-placeholder.svg`) so there are zero broken image requests. To use Samiul's real headshot:

1. Save the headshot photo to `public/images/portrait.jpg`.
2. Replace `/images/portrait-placeholder.svg` with `/images/portrait.jpg` in `index.html`, `about.html`, and `src/scripts/layout-shell.js`.

## Local Development

```bash
npm install
npm run dev
```

## Deploying as a Frontend-Only Static Site on Render

This repository includes `render.yaml` for Render Blueprints, or you can create a **Static Site** manually in the Render Dashboard:

1. Push this directory to a GitHub/GitLab repository.
   - **Note on large 3D video files:** `public/videos/wireless-headphones-product-animation.mp4` is ~172 MiB (from `samiul_3d_content/`), which exceeds GitHub's 100 MiB standard file limit. Use Git LFS (`git lfs track "public/videos/*.mp4"`) or compress it below 100 MB before pushing to GitHub.
2. In Render, click **New + -> Static Site** and select your repository.
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Optional clean-URL rewrites (already defined in `render.yaml`):
   - `/about` -> `/about.html`
   - `/projects` -> `/projects.html`
   - `/insights` -> `/insights.html`
