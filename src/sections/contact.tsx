import { ArrowUpRight, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { socialIcons } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { site, socials } from "@/data/site";

export function Contact() {
  const links = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
    ...socials.map((social) => ({
      label: social.label,
      value: social.handle,
      href: social.url,
      icon: socialIcons[social.id],
      external: true,
    })),
  ];

  return (
    <section id="contact" className="pt-20 pb-24 sm:pt-28 sm:pb-36">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="text-title">Have a project in mind? Let&apos;s connect.</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted">
            Whether you&apos;re hiring for a team or planning something new, tell me what you need and I&apos;ll tell you how I can help. I&apos;m in {site.location}.
          </p>
          <ul className="mt-10 border-b border-line">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label} className="border-t border-line">
                <a href={href} {...(external && { target: "_blank", rel: "noreferrer" })} className="group flex items-center gap-4 py-4">
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-muted transition-colors group-hover:text-accent-text" />
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{label}</span>
                    <span className="block break-all">{value}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="ml-auto size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm canSend={Boolean(process.env.RESEND_API_KEY)} email={site.email} />
        </Reveal>
      </div>
    </section>
  );
}
