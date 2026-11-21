"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SkipLink } from "@/components/ui/SkipLink";
import { nav } from "@/content/home";

const navLinkClass =
  "font-[family-name:var(--font-display)] text-xl uppercase leading-none tracking-wide";

const submenuLinkClass =
  "block w-full min-h-[3rem] whitespace-nowrap px-5 py-3 text-center font-[family-name:var(--font-display)] text-lg uppercase leading-none tracking-wide text-text-inverse transition hover:bg-accent focus-visible:bg-accent";

function NavDropdownItem({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <li className="w-full">
      <a href={href} className={submenuLinkClass}>
        {label}
      </a>
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const donateClass =
    pathname === "/donate" ? "text-primary" : "text-mpm-text";
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) setMobileSection(null);
  }, [open]);

  return (
    <>
      <SkipLink />
      <header className="sticky top-0 z-50 w-full bg-secondary">
      <nav
        className="hidden w-full items-center justify-between px-6 py-4 desktop:flex tablet:px-10 desktop:px-12"
        aria-label="Primary"
      >
        <Link href="/" className="relative h-16 w-16 shrink-0">
          <Image
            src={nav.logo.src}
            alt={nav.logo.alt}
            fill
            className="object-contain"
            sizes="64px"
            priority
          />
        </Link>

        {nav.links.map((item) =>
          "children" in item && item.children ? (
            <div key={item.label} className="group relative shrink-0">
              <a
                href={item.href}
                className={`${navLinkClass} text-mpm-text transition group-hover:text-accent group-focus-within:text-accent`}
              >
                {item.label}
              </a>
              <ul className="invisible absolute left-1/2 top-full z-10 flex w-max -translate-x-1/2 flex-col bg-[#1e1e1e] shadow-[0_4px_2px_rgba(0,0,0,0.25)] opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                {item.children.map((child) => (
                  <NavDropdownItem
                    key={child.label}
                    href={child.href}
                    label={child.label}
                  />
                ))}
              </ul>
            </div>
          ) : (
            <a
              key={item.label}
              href={item.href}
              className={`${navLinkClass} shrink-0 text-mpm-text transition hover:text-accent`}
            >
              {item.label}
            </a>
          ),
        )}

        <a
          href={nav.donate.href}
          className={`${navLinkClass} shrink-0 transition hover:text-accent ${donateClass}`}
        >
          {nav.donate.label}
        </a>
      </nav>

      <div className="flex w-full items-center justify-between px-4 py-3 desktop:hidden">
        <Link href="/" className="relative h-12 w-12 shrink-0">
          <Image
            src={nav.logo.src}
            alt={nav.logo.alt}
            fill
            className="object-contain"
            sizes="48px"
            priority
          />
        </Link>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(true)}
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span className="absolute left-0 top-0 h-0.5 w-5 bg-mpm-text" />
            <span className="absolute left-0 top-1.5 h-0.5 w-5 bg-mpm-text" />
            <span className="absolute left-0 top-3 h-0.5 w-5 bg-mpm-text" />
          </span>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-[60] desktop:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <button
          type="button"
          className={`absolute inset-0 bg-mpm-text/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          aria-label="Close menu"
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        />

        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute inset-y-0 right-0 flex w-full max-w-full flex-col bg-secondary shadow-[-8px_0_24px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-stroke px-4 py-3">
            <Link
              href="/"
              className="relative h-12 w-12 shrink-0"
              onClick={() => setOpen(false)}
            >
              <Image
                src={nav.logo.src}
                alt={nav.logo.alt}
                fill
                className="object-contain"
                sizes="48px"
              />
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center text-3xl leading-none text-mpm-text"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <ul className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
            {nav.links.map((item) => (
              <li key={item.label} className="border-b border-stroke">
                {"children" in item && item.children ? (
                  <div className="py-4">
                    <button
                      type="button"
                      className={`${navLinkClass} flex w-full items-center justify-between text-left text-mpm-text`}
                      aria-expanded={mobileSection === item.label}
                      onClick={() =>
                        setMobileSection((current) =>
                          current === item.label ? null : item.label,
                        )
                      }
                    >
                      {item.label}
                      <span className="text-2xl font-normal" aria-hidden="true">
                        {mobileSection === item.label ? "−" : "+"}
                      </span>
                    </button>
                    {mobileSection === item.label ? (
                      <ul className="-mx-4 mt-4 bg-[#1e1e1e] px-4 py-2">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <a
                              href={child.href}
                              className={`${navLinkClass} block whitespace-nowrap py-3 text-text-inverse transition hover:text-accent`}
                              onClick={() => setOpen(false)}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <a
                    href={item.href}
                    className={`${navLinkClass} block py-4 text-mpm-text`}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
            <li className="border-b border-stroke py-4">
              <a
                href={nav.donate.href}
                className={`${navLinkClass} block text-mpm-text`}
                onClick={() => setOpen(false)}
              >
                {nav.donate.label}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
    </>
  );
}
