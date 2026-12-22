import { ArrowUp } from "lucide-react";
import { socialIcons } from "@/components/icons/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { navigation, site, socials } from "@/data/site";
import { LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-10 py-14 sm:grid-cols-[1fr_auto] lg:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="flex items-center gap-2.5 text-xl font-medium tracking-tight">
            <LogoMark className="size-7" />
            {site.name}
          </p>
          <p className="mt-3 max-w-xs text-muted">{site.tagline}</p>
          <ul className="mt-5 -ml-3 flex">
            {socials.map((social) => {
              const Icon = socialIcons[social.id];
              return (
                <li key={social.id}>
                  <ButtonLink href={social.url} external variant="ghost" size="icon" aria-label={`${social.label} (opens in a new tab)`}>
                    <Icon />
                  </ButtonLink>
                </li>
              );
            })}
          </ul>
        </div>
        <nav aria-label="Footer" className="order-3 sm:col-span-2 lg:order-none lg:col-span-1">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="inline-block py-1.5 text-muted transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ButtonLink href="#home" variant="outline" className="justify-self-start">
          <ArrowUp />
          Back to top
        </ButtonLink>
      </div>
      <div className="shell">
        <p className="border-t border-line py-6 text-sm text-muted">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
