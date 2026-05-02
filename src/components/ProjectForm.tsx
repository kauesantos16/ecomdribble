"use client";

import { useActionState } from "react";
import { CATEGORIES } from "@/types/project";
import type { Project } from "@/types/project";

interface Props {
  project?: Project;
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
}

function isRedirectError(e: unknown): boolean {
  return (
    typeof e === "object" &&
    e !== null &&
    "digest" in e &&
    typeof (e as { digest: unknown }).digest === "string" &&
    (e as { digest: string }).digest.startsWith("NEXT_REDIRECT")
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-neutral-500">{label}</label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition focus:border-[#ea4c89] focus:ring-1 focus:ring-[#ea4c89]";

export default function ProjectForm({ project, action, submitLabel }: Props) {
  const [error, formAction, isPending] = useActionState(
    async (_prev: string | null, formData: FormData) => {
      try {
        await action(formData);
        return null;
      } catch (e) {
        if (isRedirectError(e)) throw e;
        return (e as Error).message;
      }
    },
    null
  );

  return (
    <form action={formAction} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Título *">
          <input name="title" required defaultValue={project?.title} placeholder="Nike Store – Checkout" className={inputCls} />
        </Field>
        <Field label="Slug * (único, sem espaços)">
          <input name="slug" required defaultValue={project?.slug} placeholder="nike-store-checkout" className={inputCls} />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Device *">
          <select name="device" required defaultValue={project?.device ?? "desktop"} className={inputCls}>
            <option value="desktop">Desktop</option>
            <option value="mobile">Mobile</option>
          </select>
        </Field>
        <Field label="Categoria *">
          <select name="category" required defaultValue={project?.category ?? "outros"} className={inputCls}>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="URL da Thumbnail *">
        <input name="thumbnail_url" required type="url" defaultValue={project?.thumbnail_url} placeholder="https://..." className={inputCls} />
      </Field>

      <Field label="URL do Vídeo MP4 *">
        <input name="video_url" required type="url" defaultValue={project?.video_url} placeholder="https://..." className={inputCls} />
      </Field>

      <Field label="Descrição">
        <textarea name="description" rows={3} defaultValue={project?.description ?? ""} placeholder="Descreva o projeto..." className={`${inputCls} resize-none`} />
      </Field>

      <Field label="Tags (separadas por vírgula)">
        <input name="tags" defaultValue={project?.tags.join(", ") ?? ""} placeholder="checkout, mobile, ux" className={inputCls} />
      </Field>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={isPending} className="rounded-xl bg-[#ea4c89] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d44478] disabled:opacity-50">
          {isPending ? "Salvando..." : submitLabel}
        </button>
        <a href="/admin" className="text-sm text-neutral-400 hover:text-neutral-700 transition-colors">
          Cancelar
        </a>
      </div>
    </form>
  );
}
