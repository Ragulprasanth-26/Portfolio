# Ragul Prasanth • Portfolio

Open Preview.html directly for a self-contained copy of the site. External links need internet access. The site includes a public email address, telephone number and two-page CV.

## Development
Use Node.js 22.12 or newer. In this folder run

    npm ci
    npm start

Run npm run build to create dist, then npm run preview to test it. Deploy dist with the Vite preset on Vercel. Firebase hosting settings retain the original project. Nothing is deployed automatically.

## Editing guide
- src/main.jsx handles navigation, history and page titles.
- src/components contains the individual homepage sections, reusable illustrations, skills chart and related links.
- src/pages contains Home, the shared Details layout, and separate ProjectPage, CompanyPage and SkillPage templates.
- src/data.js contains the original project list, roles, skill categories and contact data. The matching entries in src/content add descriptions, illustration poses, route names and links. Keep their array order aligned.
- src/style.css, glass.css, profile.css and pages.css provide shared styles, glass effects, profile and detail layouts.
- public/avatars.png and public/scenes.png hold eight cartoon poses. Replace public/Ragul-Prasanth.pdf to update the CV.

The 19 detail routes work on static hosting and in the offline copy. Examples include #/projects/ej2-pdf, #/experience/we3x and #/skills/ai-agents. The skill wheel illustrates categories without numeric proficiency scores.

After building, run python offline.py from the project folder to regenerate Preview.html from dist.
Edit the About highlights in src/components/About.jsx and the three academic scores in src/components/Education.jsx. Each ring represents the recorded score on its original scale.
"# Portfolio" 
