"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { CATEGORIES, type Project, type Device } from "@/types/project";

interface Props {
  projects: Project[];
}

const deviceTabs: { label: string; value: Device }[] = [
  { label: "Desktop", value: "desktop" },
  { label: "Mobile",  value: "mobile"  },
];

export default function GalleryClient({ projects }: Props) {
  const [device, setDevice]     = useState<Device>("desktop");
  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch]     = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (p.device !== device) return false;
      if (category && p.category !== category) return false;
      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [projects, device, category, search]);

  return (
    <div>
      {/* Search bar */}
      <div className="relative mb-6">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por título, tag ou categoria..."
          className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-11 pr-4 text-sm text-neutral-900 placeholder-neutral-400 shadow-sm outline-none transition focus:border-[#ea4c89] focus:ring-1 focus:ring-[#ea4c89]"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 hover:text-neutral-700"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Device tabs + category pills */}
      <div className="mb-8 flex flex-wrap items-center gap-3">
        {/* Device toggle */}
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

        {/* Category pills */}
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

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-neutral-400">Nenhum resultado encontrado.</p>
          <button
            onClick={() => { setSearch(""); setCategory(null); }}
            className="mt-3 text-sm text-[#ea4c89] hover:underline"
          >
            Limpar filtros
          </button>
        </div>
      ) : device === "desktop" ? (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {filtered.map((p) => <ProjectCard key={p.id} project={p} />)}
        </div>
      )}

      {filtered.length > 0 && (
        <p className="mt-10 text-center text-xs text-neutral-400">
          {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"}
        </p>
      )}
    </div>
  );
}
