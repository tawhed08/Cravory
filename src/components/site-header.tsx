"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Photo from "./photo";
import { photos } from "@/lib/cravory-content";

const navigationLinks = [
  { label: "Menu", href: "/menu" },
  { label: "Our story", href: "/our-story" },
  { label: "Locations", href: "/locations" },
  { label: "What’s on", href: "/whats-on" },
  { label: "Contact", href: "/contact" },
];

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 24" fill="none">
      <path
        d="M17 10c0 5-7 12-7 12S3 15 3 10a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [headerLight, setHeaderLight] = useState(!isHome);
  const [openMenuPathname, setOpenMenuPathname] = useState<string | null>(null);
  const menuOpen = openMenuPathname === pathname;

  useEffect(() => {
    const updateHeader = () => setHeaderLight(!isHome || window.scrollY > 120);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenuPathname(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setOpenMenuPathname(null);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header
        className={`site-header ${headerLight ? "site-header--light" : "site-header--dark"}`}
      >
        <button
          className={`menu-toggle ${menuOpen ? "menu-toggle--open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() =>
            setOpenMenuPathname(menuOpen ? null : pathname)
          }
        >
          <span />
          <span />
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link href="/#explore">Explore</Link>
          <span className="desktop-nav__divider" aria-hidden="true" />
          {navigationLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link className="wordmark" href="/" aria-label="Cravory home">
          cravory
        </Link>
        <div className="header-actions">
          <Link
            className="header-actions__location"
            href="/locations"
            aria-label="Find Cravory"
          >
            <PinIcon />
          </Link>
          <Link className="book-button" href="/book-a-table">
            <span className="book-button__full">Book a table</span>
            <span className="book-button__short">Book</span>
          </Link>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-navigation" id="mobile-navigation">
          <Photo
            src={photos.mobileMenu}
            alt=""
            className="mobile-navigation__image"
          />
          <div className="mobile-navigation__shade" />
          <div className="mobile-navigation__content">
            <nav className="mobile-navigation__links" aria-label="Explore Cravory">
              <p className="eyebrow eyebrow--light">EXPLORE CRAVORY</p>
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>
              {navigationLinks.map((link) => (
                <Link href={link.href} key={link.href} onClick={closeMenu}>
                  {link.label === "Menu" ? "The menu" : link.label}
                </Link>
              ))}
              <Link href="/book-a-table" onClick={closeMenu}>
                Book a table
              </Link>
            </nav>
            <div className="mobile-navigation__locations">
              <p className="eyebrow eyebrow--light">CRAVORY LOCATIONS</p>
              <Link href="/locations" onClick={closeMenu}>
                Find your Cravory
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
