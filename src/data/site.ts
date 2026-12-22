/** Your name, links and page-wide text. Start here when you want to change something. */
export const site = {
  name: "Roshan Bajgain",
  title: "Full-Stack Developer",
  seoTitle: "Roshan Bajgain | Full-Stack Developer, React.js & Python",
  description:
    "Roshan Bajgain is a full-stack developer in Nepal who builds responsive web applications with React.js, Next.js, Python and FastAPI.",
  availability: "Open to full-stack, React and Python roles",
  heroIntro:
    "I build web applications end to end: responsive interfaces in React and Next.js, the Python APIs behind them, and the databases underneath.",
  tagline: "Web applications, from the interface to the database.",
  location: "Nepal (UTC+5:45)",
  email: "roshan.bazgain@gmail.com",
  /**
   * Your Formspree form address, for example "https://formspree.io/f/abcdwxyz".
   * While it is empty, the contact form opens the visitor's email app instead.
   */
  formspreeUrl: "https://formspree.io/f/myejnrgg" as string,
  /** File inside /public. Replace the file and keep the name, or change this path. */
  resume: "/Roshan-Bajgain-Resume.pdf",
} as const;

export const socials = [
  { id: "github", label: "GitHub", handle: "roshan-bajgain", url: "https://github.com/roshan-bajgain" },
  { id: "linkedin", label: "LinkedIn", handle: "roshan-bajgain", url: "https://www.linkedin.com/in/roshan-bajgain/" },
] as const;

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

/** Public address of the site, used by the sitemap and link previews. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NETLIFY && process.env.URL
      ? process.env.URL
      : "http://localhost:3000");
