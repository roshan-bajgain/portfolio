# How this portfolio works

This guide has three parts: what is left for you to do, how the site was built step by step, and how each feature works.

## 1. Left for you to do

These need you, because the information was not in your GitHub.

1. **Add certificates, if you have any.** Open `src/data/experience.ts`. The certificate entry is a blank marked `draft: true`. Replace the text, then delete the `draft: true` line.
2. **Check the wording about you** in `src/data/about.ts`. It was written from your brief, your old portfolio and your GitHub profile.
3. **Read the resume once more.** `public/Roshan-Bajgain-Resume.pdf` is an improved version of the one you sent. Its file includes your phone number, so anyone who downloads it can see that.
4. **Repair the Doctor Appointment demo.** The page opens, but its server could not reach MongoDB when tested on 22 December 2026, so no doctors load. The "Live demo" button is hidden until you fix it. Check that the MongoDB Atlas cluster is running, that its network access allows Vercel, and that the connection string is set in Vercel. Then uncomment `liveUrl` in `src/data/projects.ts`.

You can see blanks by running `npm run dev`: they carry a "Draft" label. They never appear on the published site.

### Publish changes

The site is live at [roshanbajgain.netlify.app](https://roshanbajgain.netlify.app). Netlify builds it with the settings in `netlify.toml`.

1. To publish a change, push or merge it into `main`. Netlify updates the site in a minute or two.
2. If you add your own domain, also set `NEXT_PUBLIC_SITE_URL` to its full address.

Vercel works too: import the repository at [vercel.com/new](https://vercel.com/new) and keep the default settings.

## 2. What was built, step by step

### Step 1: Found real content

Your GitHub was read first, so the site shows real work instead of filler. That gave the project features, technology lists, repository links, LinkedIn address and email. Your jobs, degree and dates came from the resume you sent.

### Step 2: Took real screenshots

SPAS, the Doctor Appointment front end and the phone shop were each run on a development machine with invented demo data, then photographed. No real student or patient data appears. The images are in `src/assets/projects`.

### Step 3: Planned the structure

Content, design and behaviour are kept apart, so changing one does not break another.

```
src/
  app/          Pages and special files (home, 404, resume, sitemap, contact API)
  sections/     One file per part of the home page, in the order you scroll
  components/
    ui/         Small reusable pieces: button, form field, badge, heading
    layout/     Header, footer, logo, theme button
    motion/     Reusable animations
    icons/      Technology and brand logos
  data/         All text, projects, skills, experience and links
  hooks/        Browser behaviour: active section, theme
  lib/          Helpers: form validation, class names, skill evidence
  styles/       Colours, type sizes and keyframes
  assets/       Project images
```

### Step 4: Set the visual system

`src/styles/globals.css` holds every colour as a named token, once for dark and once for light. The palette is near-black, off-white and one electric blue. The font is Geist.

### Step 5: Built each section

Each section reads its text from `src/data`. The hero graphic follows one booking from your Doctor Appointment System through its interface, API and database, because that is what "full-stack" means in practice.

### Step 6: Added motion

Animation uses Motion (Framer Motion) and stays short. Text rises in the hero, sections fade up once, and the timeline line fills as you scroll.

### Step 7: Added search and sharing details

Page title, description, sitemap, robots file, structured data and a preview image for LinkedIn and WhatsApp.

### Step 8: Tested

| Check | Result |
| --- | --- |
| TypeScript and ESLint | No errors |
| Browser console | No errors |
| Screen widths 360, 390, 820 and 1440 pixels | No sideways scrolling |
| Accessibility scan (axe), dark and light | No violations |
| Lighthouse, desktop | 100 in performance, accessibility, best practices and SEO |
| Lighthouse, mobile | 93 performance, 100 in the other three |
| Navigation, theme, gallery, resume download, form | Each one clicked and confirmed by an automated test |

Lighthouse ran against a local copy, so the published scores can differ a little. The contact form was tested with a stand-in for the email service, so send yourself one real message after you add your key.

## 3. How each feature works

### Navigation (`components/layout/site-header.tsx`)

- **Active section.** `hooks/use-active-section.ts` uses the browser's `IntersectionObserver` to watch which section crosses the middle of the screen. That name is highlighted, and Motion slides the highlight between names.
- **Blur on scroll.** After 16 pixels of scrolling the bar gets a blurred background.
- **Phone menu.** The button opens an animated list. Escape closes it. The page jumps only after the menu has closed, because the closing animation would otherwise stop the scroll.

### Hero (`sections/hero.tsx`, `components/motion/stack-scene.tsx`)

- Each word sits in a box with hidden overflow and slides up into view.
- The three cards are ordinary HTML tilted with CSS. Choosing a layer lifts the ones above it out of the way. It plays through once by itself, then waits for the visitor.

### Daily GitHub streak (`components/github-streak.tsx`, `app/api/streak/route.ts`, `lib/streak.ts`)

1. The card in About asks the site's own address `/api/streak` for the numbers.
2. That address reads the public contribution calendar on your GitHub profile and counts the days in a row with at least one contribution. No key is needed.
3. The answer is kept for an hour, so a new contribution can take about an hour to show after GitHub counts it.

An empty today does not break the streak until the day is over. When no streak is running, the card shows your longest one from the past year instead of a zero. If GitHub can't be read, it shows a link to your profile. The username comes from the GitHub `handle` in `src/data/site.ts`.

GitHub has no official address for this without a key, so if it redesigns the calendar, `parseCalendar` in `lib/streak.ts` is the part to update.

### Skills (`sections/skills.tsx`)

There are no percentages. `lib/evidence.ts` looks through your projects for each skill and prints the project names under it. When you add a project with "Next.js" in its `stack`, it appears under Next.js automatically.

### Experience (`sections/experience.tsx`)

Reads `data/experience.ts`. Entries with `draft: true` are removed when the site is built for publishing.

### Projects (`sections/projects.tsx`, `components/project-gallery.tsx`)

- The first project fills the full width. The others alternate left and right.
- A project with more than one image gets buttons to switch between them.
- "Live demo" appears only when `liveUrl` is set, so there are no dead buttons.

**To add a project:** put its image in `src/assets/projects`, open `src/data/projects.ts`, import the image at the top, copy one block in `projects` and change the text. For a smaller entry, add it to `moreProjects`.

**To replace a screenshot:** save the new image over the old one with the same file name. A width of about 1800 pixels in 8:5 shape works best.

### Contact form (`components/contact-form.tsx`)

1. The browser checks the fields with `lib/contact.ts` and shows an error next to each problem.
2. The form sends the message to [Formspree](https://formspree.io), which emails it to you. When you press Reply, your answer goes to the visitor.
3. The visitor sees a success message, or an error with a link to send it by email instead.

The address of your Formspree form is `formspreeUrl` in `src/data/site.ts`. It is safe to publish. If you empty it, the form opens the visitor's email app instead. The free plan covered 50 messages a month in December 2026.

A hidden field catches simple spam bots.

### Light and dark theme (`hooks/use-theme.ts`, `lib/theme-script.ts`)

The button changes `data-theme` on the page, which swaps the colour tokens, and remembers the choice in the browser. A one-line script applies it before the page is drawn, so there is no flash of the wrong theme.

### Resume

The download is the PDF in `public`. `/resume` is a printable page. Jobs and education come from `src/data/experience.ts`, and the summary, skills and projects from `src/data/resume.ts`. After you update your data, open `/resume`, print it, choose "Save as PDF" and save over the old file.

### Reduced motion

If a visitor asks their device for less motion, `MotionProvider` and a rule in `globals.css` turn movement off.

### Speed

Most sections are server components, which send finished HTML and little JavaScript. Only interactive parts run in the browser. Next.js resizes the images and serves the fonts from your own site.

## 4. Quick edits

| To change | Open |
| --- | --- |
| Name, intro, availability, email, links | `src/data/site.ts` |
| About text and the information card | `src/data/about.ts` |
| Skills | `src/data/skills.ts`, with a logo in `src/components/icons/tech-icon.tsx` for a new one |
| Experience, education, certificates | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Resume summary, skills, projects and phone | `src/data/resume.ts` |
| What I do | `src/data/services.ts` |
| Colours | The top of `src/styles/globals.css` |
| Section order | `src/app/page.tsx` |
