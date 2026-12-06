"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

const navigation = [
  {
    title: "Workspace",
    items: [
      { label: "Overview", href: "/admin", monogram: "OV" },
      { label: "Menu", href: "/admin/menu", monogram: "ME" },
      { label: "Our story", href: "/admin/story", monogram: "ST" },
      { label: "Locations", href: "/admin/locations", monogram: "LO" },
      { label: "What’s on", href: "/admin/events", monogram: "EV" },
    ],
  },
  {
    title: "Guest care",
    items: [
      { label: "Reservations", href: "/admin/reservations", monogram: "RS" },
      { label: "Messages", href: "/admin/messages", monogram: "MS" },
    ],
  },
  {
    title: "Website",
    items: [
      { label: "Homepage", href: "/admin/homepage", monogram: "HP" },
      { label: "Site settings", href: "/admin/settings", monogram: "SE" },
    ],
  },
];

const pageNames = navigation.flatMap((group) => group.items);

export function PrototypeNotice() {
  return (
    <aside className="admin-prototype-notice" role="note">
      <span className="admin-prototype-notice__mark" aria-hidden="true">
        i
      </span>
      <p>
        <strong>UI prototype only.</strong> No sign-in, database, uploads, or
        public-site sync is connected. Changes are temporary and reset when you
        leave a page or reload.
      </p>
    </aside>
  );
}

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPage =
    pageNames.find((item) => item.href === pathname)?.label ?? "Overview";

  return (
    <div className={`admin-shell${menuOpen ? " admin-shell--menu-open" : ""}`}>
      <button
        className="admin-mobile-scrim"
        type="button"
        aria-label="Close admin navigation"
        onClick={() => setMenuOpen(false)}
      />
      <aside className="admin-sidebar">
        <div className="admin-sidebar__brand">
          <Link className="admin-wordmark" href="/" aria-label="Cravory home">
            cravory
          </Link>
          <span>ADMIN STUDIO</span>
        </div>
        <div className="admin-workspace">
          <span className="admin-workspace__avatar">C</span>
          <span>
            <strong>Cravory</strong>
            <small>Restaurant workspace</small>
          </span>
          <span className="admin-workspace__chevron" aria-hidden="true">
            ▾
          </span>
        </div>
        <nav className="admin-nav" aria-label="Admin navigation">
          {navigation.map((group) => (
            <div className="admin-nav__group" key={group.title}>
              <p>{group.title}</p>
              {group.items.map((item) => (
                <Link
                  className={`admin-nav__link${pathname === item.href ? " admin-nav__link--active" : ""}`}
                  href={item.href}
                  key={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="admin-nav__monogram" aria-hidden="true">
                    {item.monogram}
                  </span>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar__bottom">
          <span className="admin-preview-dot" />
          <span>
            <strong>Preview mode</strong>
            <small>Not secured or connected</small>
          </span>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
          <div className="admin-breadcrumb">
            <span>Cravory</span>
            <span aria-hidden="true">/</span>
            <strong>{currentPage}</strong>
          </div>
          <Link className="admin-view-site" href="/">
            View public site <span aria-hidden="true">↗</span>
          </Link>
        </header>
        <PrototypeNotice />
        <main className="admin-content">{children}</main>
        <footer className="admin-footer">
          <span>Cravory Admin Studio</span>
          <span>Interface preview · No data is saved</span>
        </footer>
      </div>
    </div>
  );
}
