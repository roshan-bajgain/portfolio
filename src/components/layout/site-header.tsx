"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { easeOut } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { navigation, site } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";

const sectionIds = navigation.map((item) => item.id);

export function SiteHeader() {
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const target = useRef<string | null>(null);

  // The closing animation would cancel a scroll that starts on tap, so the jump waits for it.
  const goToTarget = () => {
    if (target.current) window.location.hash = target.current;
    target.current = null;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = () => setOpen(false);
    window.addEventListener("keydown", close);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", close);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-lg" : "border-transparent",
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 rounded-lg font-medium tracking-tight">
          <LogoMark className="size-7" />
          {site.name}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            {navigation.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "location" : undefined}
                  className={cn(
                    "relative block rounded-lg px-3.5 py-2 text-[0.95rem] transition-colors hover:text-fg",
                    active === item.id ? "text-fg" : "text-muted",
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="active-section"
                      className="absolute inset-0 -z-10 rounded-lg bg-raised"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      <AnimatePresence onExitComplete={goToTarget}>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="overflow-hidden lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.35, ease: easeOut }}
          >
            <ul className="shell pt-2 pb-6">
              {navigation.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.04, duration: 0.35, ease: easeOut }}
                  className="border-b border-line last:border-0"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      target.current = item.id;
                      setOpen(false);
                    }}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn("flex items-center justify-between py-4 text-2xl tracking-tight", active === item.id ? "text-fg" : "text-muted")}
                  >
                    {item.label}
                    {active === item.id && <span className="size-2 rounded-full bg-accent-text" />}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
