"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Header() {
  const router   = useRouter();
  const pathname = usePathname();

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const isAdmin = pathname.startsWith("/admin");

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0 text-lg font-bold tracking-tight text-neutral-900">
          UI<span className="text-[#ea4c89]">Vault</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href={isAdmin ? "/" : "/admin"}
            className="rounded-full border border-neutral-200 px-4 py-1.5 text-xs font-medium text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-900"
          >
            {isAdmin ? "← Galeria" : "Admin"}
          </Link>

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
