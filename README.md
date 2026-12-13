# Rajesh Das · Developer portfolio

A static, single-page portfolio for software development and AI/ML internships. It combines four project case studies with project screenshots, course credentials, education, experience and public PDFs. It uses React, Vite, TypeScript, Tailwind CSS, Lucide React and Framer Motion. Inter and JetBrains Mono are served locally. No accounts, analytics, tracking scripts or application keys are required.

![Desktop in light mode](docs/desktop.png)

<img src="docs/mobile.png" alt="Mobile in dark mode" width="300">

## Start locally

Use Node 24 and npm. From the folder containing package.json run the following commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Use `npm run format` for Prettier, `npm run lint` for ESLint, `npm run build` for strict TypeScript checks and static output in dist, and `npm run preview` to serve that output. Serve the site at the root of its domain.

## Existing repository

The source ZIP contains the complete new tree without Git history. To preserve history, use the incremental bundle in an existing clone of [Portfolio](https://github.com/Rajesh-dev-stack/Portfolio) containing commit bdd1000. Place Portfolio.bundle one level above the clone, start with a clean working tree and run these commands from the clone. Skip branch creation if the backup already exists.

```sh
git bundle verify ../Portfolio.bundle
git branch backup/pre-react bdd1000
git fetch ../Portfolio.bundle refs/heads/redesign/react:refs/heads/redesign/react
git switch redesign/react
npm ci
npm run dev
```

The original files are preserved in the backup branch and parent commit. Avoid overlaying the ZIP onto the older project because that would leave obsolete files in the working tree. The old site and Git history contain personal contact information. Publish only the built dist directory.

## Structure and maintenance

| Path | Purpose |
| --- | --- |
| src/main.tsx, src/App.tsx | Entry point, profile, timeline, toolkit, documents and contact |
| src/components/Header.tsx | Sticky section links, keyboard menu, persisted theme and system default |
| src/components/Work.tsx | Project cards, native dialogs, certificate previews and zoom |
| src/data | Profile, skills, experience, education, document links, projects and certificates |
| src/styles.css | Theme variables, responsive layout, focus and motion rules |
| public/images/projects, public/images/certificates | Full WebP images and smaller variants |
| public/documents | Public one-page resume and two-page CV |
| public/knot.svg, public/favicon.svg, public/social.png | Original wireframe, initials and sharing image |
| vite.config.ts, vercel.json | Build plugins, metadata, sitemap and hosting configuration |
| docs, tests | Screenshots and optional browser tests |

Add a Project object in src/data/projects.ts. Give it a unique name and image key. Supply the repository, optional demo, image description, problem, implementation, features and technologies. The first two features appear on the card. Save key.webp and key-small.webp in public/images/projects using the image key, ideally 1360 and 680 pixels wide. Use genuine screenshots and review them for personal information.

Add a Certificate in src/data/certificates.ts after inspecting the document. Use its exact title, issuer and optional date and verification URL. Store key.webp and key-small.webp in public/images/certificates, up to 2000 and 480 pixels wide respectively. Review certificate IDs and QR links for sensitivity.

Update src/data/profile.ts for personal details and replace public/documents/rajesh-das-resume.pdf and public/documents/rajesh-das-cv.pdf in place. Check text, links, metadata and page counts after conversion. Keep editable originals outside public. Update index.html and public/social.png when changing the identity or introduction.

## Content audit

The source portfolio used a logo for its profile picture. The informal selfie and decorative laptop photo were left in the backup. The current design uses typography and a mathematical illustration. A direct email link and clipboard action replace the original simulated form.

| Included credential | Selection reason |
| --- | --- |
| Python Full Course Online - Complete Beginner to Advanced | Six weeks of Python coursework at GeeksforGeeks. The printed PDF link was checked. No issue date is visible. |
| Internship in Cyber Smart AI Prime (4 Weeks) | Documents the NIIT Foundation internship under the Cyber Suraksha Plus Program, issued 20 November 2026. |

The internship image includes a registration number, certificate number and verification QR code. Review before publishing. The GeeksforGeeks document has a checked direct verification link.

The original portfolio assets remain on backup/pre-react. The public site excludes the Simplilearn courses, TEXIBITION participation and code editor screenshot. Grades, hackathon participation and team leadership are based on the supplied documents.

| Source reviewed | Finding |
| --- | --- |
| [FinSmart](https://github.com/Rajesh-dev-stack/FinSmart/tree/dab3899) | Finance tracker with Firebase, rewards and Groq. The screenshot is the public login. |
| [AI Study Assistant](https://github.com/Rajesh-dev-stack/ai-study-assistant/tree/dc39d60) | React, JavaScript, PDF.js and Groq. Summaries sample up to six sections. Keyword retrieval supports Q&A. Python was absent from this implementation. |
| [Online Examination System](https://github.com/Rajesh-dev-stack/Online-Examination-System/tree/dd70840) | CreateExam imports AIhelper.js, which calls Groq. This resolves the NVIDIA reference in the supplied CV. |
| [Diabetes Risk Prediction](https://github.com/Rajesh-dev-stack/diabetes-risk-prediction/tree/718203e) | Notebook and original SHAP chart. No live application was identified. |

The public PDFs derive from the updated DOCX files. They omit the phone and neighbourhood, correct project technologies and separate chunking from retrieval. The original DOCX files remain unchanged.

## Checks and limits

Installation, development server, lint, type checking and production build passed. The Chromium smoke test checks layout at 320, 375, 390, 412, 768, 1024, 1440 and 1920 pixels. At 320 and 1440 it also checks navigation, theme persistence, keyboard dialogs and focus return, zoom, images, downloaded bytes, clipboard and back-to-top. No console errors were observed.

To repeat, run the development and preview servers in separate terminals on 127.0.0.1 ports 5173 and 4173 using the --host option. In a Python environment install Playwright with `python -m pip install playwright`, run `python -m playwright install chromium`, then run `python tests/smoke.py` from the project root. CHROME_PATH optionally overrides the Chromium executable.

Local Lighthouse 12.8.2 mobile audit on the production preview scored 94 performance, 100 accessibility, 100 best practices and 100 SEO. Scores vary by environment. This automated check does not establish WCAG conformance. Public demo screens were loaded without signing in. Authenticated features, email delivery, physical devices, assistive technologies and production hosting were not tested. Verify LinkedIn profile visibility while signed out. The currently published legacy site may still show the old contact information.

## Vercel

After approval, import the reviewed branch in Vercel, select the Vite preset, use the repository root, Node 24, npm ci, npm run build and dist. Confirm the intended domain before publishing. The build uses SITE_URL with an HTTPS scheme or Vercel’s VERCEL_PROJECT_PRODUCTION_URL to produce the canonical URL, absolute social image, sitemap.xml and robots.txt reference. Without either, it omits the canonical and sitemap and keeps the image relative. Rebuild after a domain change. Check the PDFs, social preview, mobile navigation and sitemap on the deployed domain.
