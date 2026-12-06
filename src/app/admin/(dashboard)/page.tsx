import Link from "next/link";
import { AdminEmptyState, AdminPageHeading, AdminPanel } from "@/components/admin/admin-ui";

const setupItems = [
  {
    number: "01",
    title: "Connect a database",
    description: "Store menu, events, locations, and guest requests securely.",
  },
  {
    number: "02",
    title: "Configure administrator access",
    description: "Add server-verified sign-in and role-based permissions.",
  },
  {
    number: "03",
    title: "Connect the public website",
    description: "Publish approved content to Cravory’s public pages.",
  },
];

const shortcuts = [
  { label: "Review menu content", href: "/admin/menu", mark: "ME" },
  { label: "Edit homepage preview", href: "/admin/homepage", mark: "HP" },
  { label: "Manage event drafts", href: "/admin/events", mark: "EV" },
];

export default function AdminDashboardPage() {
  return (
    <>
      <AdminPageHeading
        eyebrow="WORKSPACE OVERVIEW"
        title="A good day starts here."
        description="A clear view of your restaurant content and guest experience."
      />

      <div className="admin-stats-grid">
        {[
          ["Reservations", "Not connected", "Requests will appear after a booking backend is added."],
          ["Menu items", "Frontend only", "The public menu currently uses static project content."],
          ["Published events", "Not connected", "No event publishing service is configured."],
          ["Guest messages", "Not connected", "Contact submissions are not stored."],
        ].map(([label, value, note]) => (
          <article className="admin-stat-card" key={label}>
            <div className="admin-stat-card__top">
              <span>{label}</span>
              <span className="admin-stat-card__mark" aria-hidden="true">
                —
              </span>
            </div>
            <strong>{value}</strong>
            <p>{note}</p>
          </article>
        ))}
      </div>

      <div className="admin-dashboard-grid">
        <AdminPanel
          title="Recent activity"
          description="No activity is tracked in this prototype."
          className="admin-dashboard-grid__activity"
        >
          <AdminEmptyState
            title="Nothing to report yet"
            description="Once a secure data store is connected, changes and guest activity can be listed here."
          />
        </AdminPanel>

        <AdminPanel
          title="Quick access"
          description="Open a content preview."
          className="admin-dashboard-grid__shortcuts"
        >
          <div className="admin-shortcuts">
            {shortcuts.map((shortcut) => (
              <Link
                className="admin-shortcut"
                href={shortcut.href}
                key={shortcut.href}
              >
                <span className="admin-nav__monogram" aria-hidden="true">
                  {shortcut.mark}
                </span>
                <span>{shortcut.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </AdminPanel>
      </div>

      <AdminPanel
        title="What’s needed for a live CMS"
        description="These are prerequisites, not tasks completed by this UI preview."
        className="admin-setup-panel"
      >
        <div className="admin-setup-list">
          {setupItems.map((item) => (
            <article key={item.number} className="admin-setup-item">
              <span>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className="admin-status">Not configured</span>
            </article>
          ))}
        </div>
      </AdminPanel>
    </>
  );
}
