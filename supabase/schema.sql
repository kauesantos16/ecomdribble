-- Schema UIVault
-- Execute no Supabase Studio > SQL Editor

create table if not exists projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  slug        text not null unique,
  device      text not null check (device in ('desktop', 'mobile')),
  thumbnail_url text not null,
  video_url   text not null,
  description text,
  tags        text[] default '{}',
  created_at  timestamptz default now()
);

-- RLS: apenas usuários autenticados podem ler
alter table projects enable row level security;

create policy "Authenticated users can read projects"
  on projects for select
  using (auth.role() = 'authenticated');

-- Seed: 3 desktop + 3 mobile com placeholders públicos
insert into projects (title, slug, device, thumbnail_url, video_url, description, tags) values
(
  'Nike Store – Checkout Flow',
  'nike-store-checkout',
  'desktop',
  'https://placehold.co/1280x720/111827/ffffff?text=Nike+Store',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'Fluxo de checkout minimalista com animações suaves e foco em conversão. Tipografia bold, espaços generosos e CTA em destaque.',
  ARRAY['checkout', 'e-commerce', 'minimalismo', 'nike']
),
(
  'Zara – Product Detail Page',
  'zara-pdp',
  'desktop',
  'https://placehold.co/1280x720/1a1a2e/ffffff?text=Zara+PDP',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'Página de produto fashion com galeria full-width, seleção de tamanho e animação de entrada das fotos.',
  ARRAY['moda', 'pdp', 'galeria', 'fashion']
),
(
  'IKEA – Cart & Upsell',
  'ikea-cart',
  'desktop',
  'https://placehold.co/1280x720/0f4c75/ffffff?text=IKEA+Cart',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'Carrinho lateral com upsell inteligente, preview de itens e estimativa de frete em tempo real.',
  ARRAY['cart', 'upsell', 'sidebar', 'ikea']
),
(
  'Shopee – Home Feed',
  'shopee-home',
  'mobile',
  'https://placehold.co/720x1280/ee4d2d/ffffff?text=Shopee+Home',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'Feed principal do app Shopee com banners rotativos, categorias em scroll horizontal e cards de produto com countdown.',
  ARRAY['feed', 'mobile', 'marketplace', 'shopee']
),
(
  'Amazon – One-Tap Checkout',
  'amazon-one-tap',
  'mobile',
  'https://placehold.co/720x1280/232f3e/ffffff?text=Amazon+1-Tap',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'Experiência de compra com 1 toque: endereço, pagamento e confirmação em tela única com feedback háptico visual.',
  ARRAY['checkout', '1-tap', 'ux', 'amazon']
),
(
  'Shein – Flash Sale',
  'shein-flash-sale',
  'mobile',
  'https://placehold.co/720x1280/e91e8c/ffffff?text=Shein+Flash+Sale',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  'Tela de flash sale com contador regressivo, badges de desconto e grid de produtos com scroll infinito.',
  ARRAY['flash-sale', 'mobile', 'timer', 'shein']
);
