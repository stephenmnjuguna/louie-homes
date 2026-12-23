import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { ScrollReveal } from "@/components/scroll-reveal";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "LOUIE HOMES", template: "%s | LOUIE HOMES" },
  description: "LOUIE HOMES — Find Your Dream Home. An illustrative property discovery experience.",
  robots: { index: false, follow: false },
  icons: { icon: "/brand/louie-homes-logo.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader /><div id="main-content">{children}</div><SiteFooter /><ScrollReveal /></body></html>;
}