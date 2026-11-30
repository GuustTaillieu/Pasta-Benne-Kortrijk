"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ORDER_URL } from "@/constants/seo";
import type { DaySchedule } from "@/data/pasta-benne";
import { OpenStatusBadge } from "./OpenStatusBadge";
import cn from "@/services/cn";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/over-ons", label: "Over Benne" },
];

export function Navbar({ schedule }: { schedule?: DaySchedule[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/92 backdrop-blur-md print:hidden">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="relative flex items-center">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="Pasta Benne Home"
          >
            <Image
              src="/images/logo-mark.png"
              alt="Pasta Benne logo"
              width={66}
              height={48}
              className="h-11 w-auto transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-xl font-extrabold uppercase tracking-tight text-forest">
                Pasta Benne
              </span>
              <span className="text-[11px] font-medium uppercase tracking-widest text-forest/65">
                Sint-Elisabeth · Kortrijk
              </span>
            </span>
          </Link>

          {/* Desktop: hangend bordje rechtsstreeks onder het logo */}
          <div
            className={cn('pointer-events-none absolute left-1 top-full z-40 -mt-1 hidden origin-top transition-all duration-300 lg:block',
              scrolled
                ? "-translate-y-2 scale-95 opacity-0"
                : "translate-y-0 scale-100 opacity-100",
              pathname !== "/" && "hidden!"
            )}
          >
            <div className="pointer-events-auto">
              <OpenStatusBadge schedule={schedule} />
            </div>
          </div>
        </div>

        {/* Mobiel & tablet: zelfde Italiaanse deurbordje centraal onder de navigatiebalk */}
        <div
          className={cn('pointer-events-none absolute left-1/2 top-full z-40 -mt-1 -translate-x-1/2 origin-top scale-[0.82] transition-all duration-300 lg:hidden',
            scrolled || open
              ? "-translate-y-2 opacity-0"
              : "translate-y-0 opacity-100",
            pathname !== "/" && "hidden!"
          )}
        >
          <div className="pointer-events-auto">
            <OpenStatusBadge schedule={schedule} />
          </div>
        </div>

        <nav
          aria-label="Hoofdnavigatie"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active
                  ? "bg-forest text-cream"
                  : "text-forest/80 hover:bg-forest/8 hover:text-forest"
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-amber px-4 py-2.5 text-sm font-bold text-forest shadow-sm transition-all hover:-translate-y-0.5 hover:bg-amber-hover hover:shadow-md"
          >
            Bestel online
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 text-forest md:hidden"
            aria-expanded={open}
            aria-label={open ? "Menu sluiten" : "Menu openen"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-forest/10 bg-cream px-4 py-4 md:hidden">
          <nav
            aria-label="Mobiele navigatie"
            className="flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-base font-semibold ${active
                    ? "bg-forest text-cream"
                    : "text-forest hover:bg-forest/8"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
