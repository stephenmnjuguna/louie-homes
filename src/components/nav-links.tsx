"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/#home", label: "Home", section: "home" },
  { href: "/#properties", label: "Properties", section: "properties" },
  { href: "/#about", label: "About Us", section: "about" },
  { href: "/#contact", label: "Contact", section: "contact" },
];

export function NavLinks() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.section))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={active === link.section ? "is-active" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}