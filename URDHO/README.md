# URDHO — Team Website

**Build. Innovate. Rise.** — a premium, bilingual (English / বাংলা) website for URDHO, the student technology team of the Computer Science & Technology department, Dhaka Polytechnic Institute.

Stack: React 18 · Vite 5 · Framer Motion · Lucide React · custom CSS (no paid services).

## 1. Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # test the production build
```

## 2. Logo

The official URDHO logo is built into `public/images/` (`urdho-logo-full.png`, `urdho-logo-lockup.png`) and `public/favicon/`. To change it, replace those files (keep the names) or edit `src/components/Logo.jsx`.

## 3. Team photos

Located in `public/images/` (director and coordinator photos). Team members live in `src/data/team.js` — add an object + photo to add a new member (the section updates automatically). Add a role label to `team.roles` in the translations if you use a new role.

## 4. Add real projects

Edit `src/data/projects.js`. All current entries are labelled **sample placeholders**. For each real project set `status` (`inProgress` / `completed`), `github`, `demo`, `image`, and add its text under `projects.items.<id>` in `src/translations/translations.js` (both `en` and `bn`).

## 5. Contact form (Formspree — free)

1. Create a free form at https://formspree.io and copy its endpoint (e.g. `https://formspree.io/f/abcdwxyz`).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_ENDPOINT=...`.
3. Optional public links (hidden when empty): `VITE_CONTACT_EMAIL`, `VITE_FACEBOOK_URL`, `VITE_LINKEDIN_URL`, `VITE_GITHUB_URL`.

Until the endpoint is set, the form validates but shows a clear "not connected yet" message instead of pretending to send.

## 6. Languages

All text is in `src/translations/translations.js` (`en` and `bn`). State is handled by `src/context/LanguageContext.jsx` and saved in `localStorage`. Names (URDHO, Fahimul Islam, MD Ashraful Islam Hridoy) stay in English.

## 7. Deploy to Vercel

1. Push the project to GitHub (`.env` and `node_modules` are git-ignored).
2. On https://vercel.com choose **Add New → Project** and import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist` (already set in `vercel.json`).
4. Under **Settings → Environment Variables** add `VITE_FORMSPREE_ENDPOINT` (and optional social variables), then redeploy.

## Structure

```
public/images, public/favicon   assets
src/components                  Navbar, Preloader, Logo, ParticleField, ProjectModal ...
src/sections                    Hero, About, Team, Projects, Services, Skills, Innovation, Contact
src/data                        team.js, projects.js, site.js
src/context                     LanguageContext.jsx
src/translations                translations.js
src/styles/index.css            all styling
```

Animations respect `prefers-reduced-motion`.
