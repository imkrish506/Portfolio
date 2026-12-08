# Kriish Mehta / The story so far / Portfolio V2.1

A single-page, editorial film-style personal portfolio. Built with Next.js 15 App Router, TypeScript, SCSS, GSAP (ScrollTrigger and SplitText), Motion for React (Framer Motion), Lenis and a responsive Canvas 2D portrait renderer. No database or backend is necessary.

## V2.1 typography fix

The Director's Note now uses real whitespace between independently animated word spans, restoring natural word spacing and responsive line wrapping. The gentle GSAP wave pauses when the heading is offscreen. The visible portfolio edition remains Volume 1. All other V2 content and assets are retained.

## Start on Windows (recommended)

1. Right-click the ZIP and choose **Extract All**. Do not run files from inside the compressed archive. Extract into a new folder, e.g. `kriish-portfolio-v2.1`.
2. Open the extracted folder. It must contain `package.json`, `src`, `public` and `START-PORTFOLIO.cmd` directly inside it. The ZIP deliberately has no extra wrapper folder.
3. Double-click **START-PORTFOLIO.cmd**. This changes to the project's own folder, installs dependencies if Next.js is missing, and runs the development server. You need Node.js LTS (20.9+; Node 22 LTS recommended) and an internet connection for npm and Google font downloads.
4. When Next.js says `Ready`, visit http://localhost:3000. If Next.js chooses another port, use the address printed in the terminal. Keep the terminal open. Press Ctrl+C to stop.

Or, open the folder containing `package.json` in VS Code, then run:

```bash
npm install
npm run dev
```

Do not install the dependencies in the parent folder; that causes ENOENT/package.json errors. No individual animation-library installation is required.

## Edit content

Open `src/data/portfolio.ts`. Save changes and Next.js updates the local preview. The site intentionally does not use an admin dashboard or a database. When deployed, commit your changes and redeploy.

- `heroLine`, `intro`, `manifesto`: first impression.
- `chapters`: five film chapters, including title, body paragraphs and quote.
- `skills`: add/edit/reorder the cards. Keep at least one skill. The orbit uses the array length dynamically. You may use one of the icon keys in `src/components/Icons.tsx`.
- `experience`, `education`, `certifications`, `now`: professional information.
- `translator`, `process`: interactive examples and workflow.
- `email`: add your real address. Until then, the site only displays the working LinkedIn contact action. No fake email is displayed.
- `linkedin`: replace your LinkedIn URL if needed.
- `photos`: replace an image file in `public/images/` or edit the `src`, alt text, width and height. The Canvas renderer and normal image use the same hero source. Use a local WebP/JPEG, not an external URL. Keep a portrait aspect ratio for best results.

## Photography

`hero-kriish.webp` is an AI-assisted studio-style edit of the striped-shirt portrait. `connect-kriish.webp` is the real café photograph with white-balance, cropping and contrast correction; use it as the hero if you prefer the original. `personal-kriish.webp` is the real maroon-shirt photograph with cropping, contrast, colour and clarity enhancements. `archive-kriish.webp` is a monochrome edit from the original project. These are personal editorial photographs, not documentary images from the exact career dates. Review the AI edit for likeness before publishing. `social-card.webp` is the Open Graph sharing card; update it if you change the branding.

## Adjust the design and animations

- `src/app/globals.scss`: palette, typography, spacing, all responsive styling. Main design tokens are at the top. Geist, Geist Mono and Instrument Serif are loaded with Next.js font optimisation.
- `src/components/HeroPortrait.tsx`: image sampling, pixel dispersion, hover/tap assembly, crisp-photo reveal. Set the scatter radius, animation smoothing and pixel budgets here. Reduced-motion users see the actual portrait. Uses one canvas and pauses drawing offscreen.
- `src/components/SkillsOrbit.tsx` and `src/lib/orbit.ts`: true elliptical skill-card rotation, drag/swipe, previous/next, pause/play, focus handling and responsive card positioning. Reduced-motion users get a native horizontal card rail. A complete skills list is also available beneath it.
- `src/components/FilmMotion.tsx`: scoped GSAP animation, line reveals, scroll-based word highlights, photo wipe, Lenis smooth scrolling, progress indicator. Animations revert on cleanup. Lenis runs on the GSAP ticker, not a separate requestAnimationFrame loop.
- `src/components/Navigation.tsx`, `Translator.tsx`, `ContactActions.tsx`: Motion for React interactions and transitions; GSAP does not animate their internal properties.
- `src/app/page.tsx`: section arrangement, section headings and conceptual illustrations. Source content is rendered on the server for the story and professional sections.

## Production build / deployment

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

1. Put the **contents** of the extracted folder in a new GitHub repository. Do not include `.next`, `node_modules`, `.env.local` or other secrets.
2. Import the GitHub repository in Vercel, select **Next.js** and leave the default build command (`npm run build`) and output settings.
3. Add `NEXT_PUBLIC_SITE_URL` to the Vercel environment variables after selecting your final domain, e.g. `https://your-domain.com`. The app also uses Vercel's deployment URL when available.
4. Deploy, check the preview, then connect the custom domain. All photos are stored with the project; no image host is required.

## Validation and limitations

The reference design is an original interpretation of Quang Studio and Switched On, not a reproduction of their proprietary assets, source code or exact fonts. The portfolio preserves the supplied career dates and certification wording; check credentials and contact details before publishing. Additional skill descriptions are deliberately written as areas of familiarity, not fabricated metrics.

The generation environment could not reach npm's registry. The TypeScript source was syntax-checked and the image assets, stylesheet structure, ZIP structure, and orbit geometry were checked. A static markup rendering using fallback fonts at 1440px, 390px and 320px widths showed no page-width overflow or missing images. The actual Next.js build, live browser interactions, dependency resolution and Lighthouse performance were not verified in that environment. Run the commands above and test on desktop and mobile before publishing. No guaranteed frame rate or Lighthouse score is claimed.

## Quick checks once it starts

- Move over the hero photo. Scattered pixels converge and then reveal the complete portrait. Tap or press Enter to keep it assembled; tap again to release.
- Scroll through each chapter, then navigate using the header links.
- Observe the orbit rotating. Drag sideways or use the arrows; pause the auto-rotation when reading a card. Expand **View all skills** for a text-first view.
- Use both translator arrows. Check that LinkedIn opens your profile.
- Test reduced-motion settings and mobile widths. Enable the email button by adding a real email address in the data file.

## Chapter 04 update

The original five chapters, photographs, navigation, interactive skill orbit, translator and contact section are preserved. Chapter 04 now includes the current Business Analyst role, Australian RTO domain, SMS/LMS project delivery, system/API integrations, test case documentation and UAT. Its layout, cards and delivery diagram use the original design system and scroll-reveal engine. Edit the chapter and `currentWork` data in `src/data/portfolio.ts` to personalise the wording.

The ZIP excludes `node_modules`, `.next`, `.git` and local environment secrets. On Windows, extract the complete folder and double-click `START-PORTFOLIO.cmd` (Node.js LTS required). Alternatively run `npm ci`, then `npm run dev` and visit `http://localhost:3000`. For a production deployment run `npm ci && npm run build && npm start`, or import the project into a Next.js-compatible host such as Vercel. The original empty contact-email setting remains unchanged; set your email in `src/data/portfolio.ts` if desired.
