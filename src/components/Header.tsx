"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { NAV, SECONDARY_NAV } from "@/lib/content";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change.
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <>
      {/* Secondary navigation bar (Site Map §1) */}
      <div className="hidden bg-navy-950 text-white sm:block">
        <div className="mx-auto flex max-w-content items-center justify-between gap-6 px-5 py-2 text-xs sm:px-8 lg:px-10">
          <div className="flex items-center gap-5">
            {SECONDARY_NAV.left.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-navy-100/85 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-5">
            {SECONDARY_NAV.right.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-medium text-navy-100/85 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-shadow duration-300",
          scrolled
            ? "bg-ivory/95 shadow-header backdrop-blur-md"
            : "bg-ivory/80 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
          <Logo />

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-1 xl:flex"
            aria-label="Primary"
          >
            {NAV.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenMenu(item.label)}
                onMouseLeave={() => {
                  setOpenMenu(null);
                  setOpenSubMenu(null);
                }}
                onFocus={() => item.children && setOpenMenu(item.label)}
                onBlur={(e) => {
                  // Close only when focus leaves the whole group (link + panel).
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setOpenMenu(null);
                    setOpenSubMenu(null);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setOpenMenu(null);
                    setOpenSubMenu(null);
                  }
                }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive(item.href)
                      ? "text-forest"
                      : "text-ink/80 hover:text-navy",
                  )}
                  aria-expanded={
                    item.children ? openMenu === item.label : undefined
                  }
                >
                  {item.label}
                  {item.children ? (
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform",
                        openMenu === item.label && "rotate-180",
                      )}
                      aria-hidden
                    />
                  ) : null}
                </Link>

                {item.children && openMenu === item.label ? (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="min-w-[240px] animate-fade-in rounded-2xl border border-line bg-white p-2 shadow-card">
                      {item.children.map((child) =>
                        child.children ? (
                          <div
                            key={child.label}
                            className="relative"
                            onMouseEnter={() => setOpenSubMenu(child.label)}
                            onMouseLeave={() => setOpenSubMenu(null)}
                          >
                            <Link
                              href={child.href}
                              className="flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm text-ink/80 transition-colors hover:bg-ivory hover:text-forest"
                            >
                              {child.label}
                              <ChevronDown
                                className="h-3.5 w-3.5 -rotate-90 text-slate/60"
                                aria-hidden
                              />
                            </Link>
                            {openSubMenu === child.label ? (
                              <div className="absolute left-full top-0 pl-2">
                                <div className="min-w-[220px] animate-fade-in rounded-2xl border border-line bg-white p-2 shadow-card">
                                  {child.children.map((grandchild) => (
                                    <Link
                                      key={grandchild.label}
                                      href={grandchild.href}
                                      className="block rounded-xl px-3.5 py-2.5 text-sm text-ink/80 transition-colors hover:bg-ivory hover:text-forest"
                                    >
                                      {grandchild.label}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                          </div>
                        ) : (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="block rounded-xl px-3.5 py-2.5 text-sm text-ink/80 transition-colors hover:bg-ivory hover:text-forest"
                          >
                            {child.label}
                          </Link>
                        ),
                      )}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink/70 transition-colors hover:bg-navy-50 hover:text-navy"
              aria-label="Search the site"
            >
              <Search className="h-5 w-5" />
            </button>

            <Link
              href="/contact#work-with-us"
              className="hidden rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-navy-800 md:inline-flex"
            >
              Work With Us
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-navy transition-colors hover:bg-navy-50 xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        isActive={isActive}
      />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

function MobileMenu({
  open,
  onClose,
  isActive,
}: {
  open: boolean;
  onClose: () => void;
  isActive: (href: string) => boolean;
}) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [expandedChild, setExpandedChild] = useState<string | null>(null);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[60] xl:hidden",
        open ? "pointer-events-auto" : "pointer-events-none invisible",
      )}
      aria-hidden={!open}
    >
      <div
        className={cn(
          "absolute inset-0 bg-navy-950/50 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          "absolute right-0 top-0 flex h-full w-[min(86vw,380px)] flex-col bg-ivory shadow-2xl transition-transform duration-300 ease-out-expo",
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-label="Site menu"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy-50"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
          {NAV.map((item) => (
            <div
              key={item.label}
              className="border-b border-line/60 last:border-0"
            >
              {item.children ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setExpanded((e) => (e === item.label ? null : item.label));
                      setExpandedChild(null);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-3.5 text-left text-base font-medium",
                      isActive(item.href) ? "text-forest" : "text-navy",
                    )}
                    aria-expanded={expanded === item.label}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform",
                        expanded === item.label && "rotate-180",
                      )}
                      aria-hidden
                    />
                  </button>
                  {expanded === item.label ? (
                    <div className="pb-2">
                      {item.children.map((child) =>
                        child.children ? (
                          <div key={child.label}>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedChild((e) =>
                                  e === child.label ? null : child.label,
                                )
                              }
                              className="flex w-full items-center justify-between rounded-lg px-6 py-2.5 text-left text-sm text-slate hover:text-forest"
                              aria-expanded={expandedChild === child.label}
                            >
                              {child.label}
                              <ChevronDown
                                className={cn(
                                  "h-3.5 w-3.5 transition-transform",
                                  expandedChild === child.label && "rotate-180",
                                )}
                                aria-hidden
                              />
                            </button>
                            {expandedChild === child.label ? (
                              <div className="pb-1">
                                {child.children.map((grandchild) => (
                                  <Link
                                    key={grandchild.label}
                                    href={grandchild.href}
                                    onClick={onClose}
                                    className="block rounded-lg px-9 py-2 text-sm text-slate/90 hover:text-forest"
                                  >
                                    {grandchild.label}
                                  </Link>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        ) : (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={onClose}
                            className="block rounded-lg px-6 py-2.5 text-sm text-slate hover:text-forest"
                          >
                            {child.label}
                          </Link>
                        ),
                      )}
                    </div>
                  ) : null}
                </>
              ) : (
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block px-3 py-3.5 text-base font-medium",
                    isActive(item.href) ? "text-forest" : "text-navy",
                  )}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="border-t border-line p-4">
          <Link
            href="/contact#work-with-us"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
          >
            Work With Us
          </Link>
        </div>
      </div>
    </div>
  );
}
