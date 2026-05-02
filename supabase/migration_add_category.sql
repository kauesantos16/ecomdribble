-- Migration: adicionar coluna category
-- Execute no Supabase Studio > SQL Editor

alter table projects
  add column if not exists category text not null default 'outros';

-- Atualizar os projetos de seed com categoria
update projects set category = 'checkout'        where slug = 'nike-store-checkout';
update projects set category = 'pagina-produto'  where slug = 'zara-pdp';
update projects set category = 'carrinho'        where slug = 'ikea-cart';
update projects set category = 'pagina-inicial'  where slug = 'shopee-home';
update projects set category = 'checkout'        where slug = 'amazon-one-tap';
update projects set category = 'pagina-inicial'  where slug = 'shein-flash-sale';
