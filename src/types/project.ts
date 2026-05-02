export type Device = "desktop" | "mobile";

export interface Project {
  id: string;
  title: string;
  slug: string;
  device: Device;
  category: string;
  thumbnail_url: string;
  video_url: string;
  description: string | null;
  tags: string[];
  created_at: string;
}

export const CATEGORIES: { value: string; label: string }[] = [
  { value: "pagina-inicial",  label: "Página Inicial" },
  { value: "pagina-produto",  label: "Página de Produto" },
  { value: "checkout",        label: "Checkout" },
  { value: "carrinho",        label: "Carrinho" },
  { value: "navegacao",       label: "Navegação" },
  { value: "hero",            label: "Hero" },
  { value: "footer",          label: "Footer" },
  { value: "outros",          label: "Outros" },
];
