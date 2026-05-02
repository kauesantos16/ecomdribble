import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Header from "@/components/HeaderServer";
import DeviceFrame from "@/components/DeviceFrame";
import { CATEGORIES, type Project } from "@/types/project";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single<Project>();

  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <a
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-neutral-900 transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Voltar à galeria
        </a>

        <div className="flex justify-center">
          <DeviceFrame
            device={project.device}
            thumbnailUrl={project.thumbnail_url}
            videoUrl={project.video_url}
            title={project.title}
          />
        </div>

        <div className="mt-10 max-w-2xl mx-auto">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <h1 className="text-2xl font-semibold text-neutral-900">{project.title}</h1>
            <div className="flex items-center gap-2">
              {project.category && (
                <span className="rounded-full bg-[#ea4c89]/10 px-3 py-1 text-xs font-medium text-[#ea4c89]">
                  {CATEGORIES.find((c) => c.value === project.category)?.label ?? project.category}
                </span>
              )}
              <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium uppercase tracking-wider text-neutral-500">
                {project.device}
              </span>
            </div>
          </div>

          {project.description && (
            <p className="mt-4 text-sm leading-relaxed text-neutral-500">
              {project.description}
            </p>
          )}

          {project.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.tags.map((tag) => (
                <span key={tag} className="text-sm text-neutral-400 hover:text-neutral-700 transition-colors">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
