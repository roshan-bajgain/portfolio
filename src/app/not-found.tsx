import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/layout/logo";
import { buttonStyles } from "@/components/ui/button-styles";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell grid min-h-svh content-center justify-items-start">
      <LogoMark className="size-14" />
      <h1 className="mt-8 text-title">This page doesn&apos;t exist.</h1>
      <p className="mt-4 max-w-[46ch] text-lg text-muted">The link may be old or mistyped. Everything on this site is on the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonStyles({ size: "lg" })}>Go to the home page</Link>
        <Link href="/#projects" className={buttonStyles({ size: "lg", variant: "outline" })}>See projects</Link>
      </div>
    </main>
  );
}
