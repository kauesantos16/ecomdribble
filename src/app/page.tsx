import { createClient } from "@/lib/supabase/server";
import GalleryClient from "@/components/GalleryClient";
import Header from "@/components/HeaderServer";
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
      <main className="px-6 py-10">
        <GalleryClient projects={projects ?? []} />
      </main>
    </div>
  );
}
