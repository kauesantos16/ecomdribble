"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Props {
  isAdmin: boolean;
}

export default function Header({ isAdmin }: Props) {
  const router   = useRouter();
  const pathname = usePathname();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const onAdminRoute = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
      <div className="flex items-center justify-between gap-6 px-6 py-3">
        <Link href="/" className="shrink-0 text-lg font-bold tracking-tight text-neutral-900">
          UI<span className="text-[#ea4c89]">Vault</span>
        </Link>

        <div className="flex items-center gap-3">
          {isAdmin && (
            <Link
              href={onAdminRoute ? "/" : "/admin"}
              className="rounded-full border border-neutral-200 px-4 py-1.5 text-xs font-medium text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-900"
            >
              {onAdminRoute ? "← Galeria" : "Admin"}
            </Link>
          )}

          <button
            onClick={handleSignOut}
            className="rounded-full border border-neutral-300 px-4 py-1.5 text-xs font-medium text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-900"
          >
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
