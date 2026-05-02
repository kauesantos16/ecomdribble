"use client";

import { useFormStatus } from "react-dom";

interface Props {
  label: string;
}

export default function SubmitButton({ label }: Props) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-xl bg-[#ea4c89] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d44478] disabled:opacity-50"
    >
      {pending ? "Salvando..." : label}
    </button>
  );
}
