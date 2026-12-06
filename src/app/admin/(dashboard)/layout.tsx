import type { Metadata } from "next";
import AdminShell from "@/components/admin/admin-shell";

export const metadata: Metadata = {
  title: "Admin Studio Preview | Cravory",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
