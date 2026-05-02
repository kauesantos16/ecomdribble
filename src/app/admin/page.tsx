import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import Header from "@/components/HeaderServer";
import DeleteButton from "@/components/DeleteButton";
import { CATEGORIES, type Project } from "@/types/project";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Project[]>();

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900">Projetos</h1>
            <p className="mt-0.5 text-sm text-neutral-400">{projects?.length ?? 0} publicados</p>
          </div>
          <Link
            href="/admin/novo"
            className="rounded-xl bg-[#ea4c89] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d44478]"
          >
            + Novo projeto
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-100 bg-neutral-50 text-left text-xs font-medium uppercase tracking-wider text-neutral-400">
                <th className="px-5 py-3">Projeto</th>
                <th className="px-5 py-3">Device</th>
                <th className="px-5 py-3">Categoria</th>
                <th className="px-5 py-3">Tags</th>
                <th className="px-5 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {(projects ?? []).map((p) => (
                <tr key={p.id} className="group hover:bg-neutral-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.thumbnail_url}
                        alt={p.title}
                        className="h-10 w-16 rounded-lg object-cover bg-neutral-100 shrink-0"
                      />
                      <div>
                        <p className="font-medium text-neutral-900">{p.title}</p>
                        <p className="text-xs text-neutral-400">/p/{p.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-xs capitalize text-neutral-500">
                      {p.device}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-neutral-500">
                    {CATEGORIES.find((c) => c.value === p.category)?.label ?? p.category}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {p.tags.slice(0, 3).map((t) => (
                        <span key={t} className="text-[11px] text-neutral-400">#{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center justify-end gap-4">
                      <Link
                        href={`/admin/${p.id}/editar`}
                        className="text-xs text-neutral-400 hover:text-neutral-900 transition-colors"
                      >
                        Editar
                      </Link>
                      <DeleteButton id={p.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {(projects ?? []).length === 0 && (
            <div className="py-16 text-center text-sm text-neutral-400">
              Nenhum projeto ainda.{" "}
              <Link href="/admin/novo" className="text-[#ea4c89] hover:underline">
                Criar o primeiro
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
