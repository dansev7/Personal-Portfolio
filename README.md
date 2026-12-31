# Daniel Ayele: portfolio

The site at <https://daniel-ayele.vercel.app>. Next.js and TypeScript, rendered as one static page.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Where things are

- `lib/content.ts`: all text. Projects and their case studies, experience, services, the method steps and the four system layers.
- `app/page.tsx`: the page, section by section.
- `components/Header.tsx`: navigation, phone menu and reading progress bar.
- `components/ModeSwitch.tsx`: switches between the hiring view and the client view. It sets `data-mode` on `<body>`, and CSS shows `.only-hiring` or `.only-client`.
- `components/LayerExplorer.tsx`: the system cut into four layers in the hero.
- `components/Work.tsx`: the expanding project rows with tabbed case studies.
- `components/Demos.tsx`: the small demos inside each project (patient journey, clinic languages, six apps, review boxes).
- `app/globals.css`: the dark visual system. Additions for the interactive pieces are at the end.

Every claim on the site is backed by a repository, a live link or a confirmed fact. Add no numbers, clients or testimonials that cannot be checked.

## Add a project

Add an entry to `projects` in `lib/content.ts`. Put a screenshot in `public/work/` and set `image` with its real width and height, or leave `image` out and pick a `visual`.

## Still to add

- A résumé PDF at `public/daniel-ayele-resume.pdf`, with a link in the hero.
- Real screenshots for EthioHIMS and Tibeb Kids, using demo data only.
- Client testimonials, once clients have given them in writing.
