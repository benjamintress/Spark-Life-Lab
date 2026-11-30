"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

// A Link to an in-page section (e.g. "#clarity-check" or "/#clarity-check") that always scrolls,
// even when the address bar already ends in that hash. Next.js treats a click on a link to the
// current URL as a no-op, so without this a second click on a "Take the Midlife Clarity Check"
// button (or a click after using the header CTA) did nothing.
// Links from other pages navigate normally and Next.js scrolls to the section as before.

type HashLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
};

const norm = (v: string) => (v.length > 1 ? v.replace(/\/+$/, "") : v);

export function HashLink({ href, className, children, onClick }: HashLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const path = href.slice(0, hashIndex);
    const id = href.slice(hashIndex + 1);
    if (path !== "" && norm(path) !== norm(pathname ?? "")) return; // another page: normal navigation
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // new tab etc.
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
  };

  return (
    <Link className={className} href={href} onClick={handleClick}>
      {children}
    </Link>
  );
}
