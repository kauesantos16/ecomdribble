"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
}

export async function createProject(formData: FormData) {
  const supabase = await createClient();

  const payload = {
    title:         formData.get("title") as string,
    slug:          formData.get("slug") as string,
    device:        formData.get("device") as string,
    category:      formData.get("category") as string,
    thumbnail_url: formData.get("thumbnail_url") as string,
    video_url:     formData.get("video_url") as string,
    description:   formData.get("description") as string,
    tags:          parseTags(formData.get("tags") as string),
  };

  const { error } = await supabase.from("projects").insert(payload);
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await createClient();

  const payload = {
    title:         formData.get("title") as string,
    slug:          formData.get("slug") as string,
    device:        formData.get("device") as string,
    category:      formData.get("category") as string,
    thumbnail_url: formData.get("thumbnail_url") as string,
    video_url:     formData.get("video_url") as string,
    description:   formData.get("description") as string,
    tags:          parseTags(formData.get("tags") as string),
  };

  const { error } = await supabase.from("projects").update(payload).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/");
  revalidatePath("/admin");
}
