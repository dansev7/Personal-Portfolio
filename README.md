# Daniel Ayele: portfolio

The site at <https://daniel-ayele.vercel.app>. Next.js, TypeScript and Tailwind CSS, rendered as static pages.

## Run it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Change the content

All text lives in [`lib/content.ts`](lib/content.ts): the headline, projects and case studies, experience, skills and services. Pages read from that file, so no page needs editing to change wording.

Every claim on the site is backed by a repository, a live link or a stated fact. Keep it that way: add no numbers, clients or testimonials that cannot be checked.

## Add a case study

1. Add a project to `projects` in `lib/content.ts` with a new `slug`.
2. Put its screenshot in `public/work/` and set `image` with the real width and height.
3. The page appears at `/work/<slug>` and in the sitemap.

## Still to add

- A résumé PDF at `public/daniel-ayele-resume.pdf`, with a link in the hero.
- Screenshots for EthioHIMS and Tibeb Kids, using demo data only.
- Client testimonials, once clients have given them in writing.
