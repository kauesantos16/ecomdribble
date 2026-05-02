"use client";

import { useState, useTransition } from "react";
import { deleteProject } from "@/app/admin/actions";

export default function DeleteButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirm) {
    return (
      <span className="flex items-center gap-2">
        <span className="text-xs text-neutral-500">Confirmar?</span>
        <button
          onClick={() => startTransition(() => deleteProject(id))}
          disabled={isPending}
          className="text-xs font-medium text-red-500 hover:text-red-700 disabled:opacity-50"
        >
          {isPending ? "Excluindo..." : "Sim"}
        </button>
        <button
          onClick={() => setConfirm(false)}
          className="text-xs text-neutral-400 hover:text-neutral-700"
        >
          Não
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirm(true)}
      className="text-xs text-neutral-400 hover:text-red-500 transition-colors"
    >
      Excluir
    </button>
  );
}
