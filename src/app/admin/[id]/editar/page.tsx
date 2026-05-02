import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Header from "@/components/HeaderServer";
import ProjectForm from "@/components/ProjectForm";
import { updateProject } from "@/app/admin/actions";
import type { Project } from "@/types/project";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditarProjetoPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single<Project>();

  if (!project) notFound();

  const action = updateProject.bind(null, id);

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <a href="/admin" className="mb-4 inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-900 transition-colors">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Voltar
          </a>
          <h1 className="text-xl font-semibold text-neutral-900">Editar projeto</h1>
          <p className="mt-0.5 text-sm text-neutral-400">{project.title}</p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
          <ProjectForm project={project} action={action} submitLabel="Salvar alterações" />
        </div>
      </main>
    </div>
  );
}
