"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import FeedCard from "@/components/FeedCard";
import { CATEGORIES, type Project, type Device } from "@/types/project";

interface Props {
  projects: Project[];
}

type View = "novidades" | "todos";

const deviceTabs: { label: string; value: Device }[] = [
  { label: "Desktop", value: "desktop" },
  { label: "Mobile",  value: "mobile"  },
];

export default function GalleryClient({ projects }: Props) {
  const [view, setView]         = useState<View>("novidades");
  const [device, setDevice]     = useState<Device>("desktop");
  const [category, setCategory] = useState<string | null>(null);

  const feedProjects = useMemo(
    () => [...projects].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()),
    [projects]
  );

  const gridProjects = useMemo(() => {
    return projects.filter((p) => {
      if (p.device !== device) return false;
      if (category && p.category !== category) return false;
      return true;
    });
  }, [projects, device, category]);

  return (
    <div>
      {/* View tabs — grandes, proeminentes */}
      <div className="mb-8 flex gap-1 border-b border-neutral-200">
        {(["novidades", "todos"] as View[]).map((v) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`relative px-6 py-3 text-sm font-semibold capitalize transition-colors ${
              view === v
                ? "text-neutral-900"
                : "text-neutral-400 hover:text-neutral-700"
            }`}
          >
            {v === "novidades" ? "Novidades" : "Explorar tudo"}
            {view === v && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-full bg-[#ea4c89]" />
            )}
          </button>
        ))}
      </div>

      {view === "novidades" ? (
        /* ── Feed estilo Instagram/LinkedIn ── */
        <div className="mx-auto max-w-2xl">
          {feedProjects.length === 0 ? (
            <p className="py-24 text-center text-sm text-neutral-400">Nenhum projeto ainda.</p>
          ) : (
            <div className="divide-y divide-neutral-100">
              {feedProjects.map((p) => <FeedCard key={p.id} project={p} />)}
            </div>
          )}
        </div>
      ) : (
        /* ── Grid Dribbble — largura total ── */
        <div>
          {/* Filtros */}
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <div className="flex gap-1 rounded-xl bg-neutral-100 p-1">
              {deviceTabs.map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setDevice(tab.value)}
                  className={`rounded-lg px-4 py-1.5 text-sm font-medium transition-colors ${
                    device === tab.value
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-neutral-200" />

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory(null)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === null
                    ? "bg-neutral-900 text-white"
                    : "border border-neutral-300 text-neutral-500 hover:border-neutral-400 hover:text-neutral-800"
                }`}
              >
                Todos
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setCategory(category === cat.value ? null : cat.value)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    category === cat.value
                      ? "bg-[#ea4c89] text-white"
                      : "border border-neutral-300 text-neutral-500 hover:border-neutral-400 hover:text-neutral-800"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {gridProjects.length === 0 ? (
            <div className="flex flex-col items-center py-24 text-center">
              <p className="text-neutral-400">Nenhum resultado.</p>
              <button onClick={() => setCategory(null)} className="mt-3 text-sm text-[#ea4c89] hover:underline">
                Limpar filtro
              </button>
            </div>
          ) : device === "desktop" ? (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 xl:grid-cols-4">
              {gridProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {gridProjects.map((p) => <ProjectCard key={p.id} project={p} />)}
            </div>
          )}

          {gridProjects.length > 0 && (
            <p className="mt-10 text-center text-xs text-neutral-400">
              {gridProjects.length} {gridProjects.length === 1 ? "projeto" : "projetos"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
