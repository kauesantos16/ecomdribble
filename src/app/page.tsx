import { createClient } from "@/lib/supabase/server";
import GalleryClient from "@/components/GalleryClient";
import Header from "@/components/Header";
import type { Project } from "@/types/project";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .returns<Project[]>();

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <GalleryClient projects={projects ?? []} />
      </main>
    </div>
  );
}
