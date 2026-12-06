import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Admin access setup | Cravory",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="admin-login-screen">
      <div className="admin-login-card">
        <Link className="admin-wordmark admin-login-card__wordmark" href="/">
          cravory
        </Link>
        <p className="admin-eyebrow">ADMIN ACCESS</p>
        <h1>Sign-in isn’t set up yet.</h1>
        <p className="admin-login-card__copy">
          This project has no authentication service or administrator account
          configured. This preview does not accept credentials and the
          dashboard is not protected.
        </p>
        <div className="admin-login-card__notice">
          To enable secure access, connect a server-side authentication provider
          and database before using an admin dashboard with real content.
        </div>
        <Link className="admin-button admin-button--primary" href="/admin">
          Open the unprotected UI preview
        </Link>
        <Link className="admin-login-card__back" href="/">
          Return to the Cravory website
        </Link>
      </div>
    </main>
  );
}
