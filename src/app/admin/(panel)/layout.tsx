import Link from "next/link";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import LogoutButton from "@/components/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div>
      <div className="border-b border-slate-200 bg-brand-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm">
          <div className="flex items-center gap-6">
            <span className="font-semibold">Admin</span>
            <Link href="/admin" className="text-brand-100 hover:text-white">Packages</Link>
            <Link href="/admin/packages/new" className="text-brand-100 hover:text-white">New package</Link>
            <Link href="/admin/inquiries" className="text-brand-100 hover:text-white">Inbox</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-brand-100 sm:inline">{admin.email}</span>
            <LogoutButton />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
    </div>
  );
}
