-- Migration: políticas de escrita para usuários autenticados
-- Execute no Supabase Studio > SQL Editor

create policy "Authenticated users can insert projects"
  on projects for insert
  with check (auth.role() = 'authenticated');

create policy "Authenticated users can update projects"
  on projects for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete projects"
  on projects for delete
  using (auth.role() = 'authenticated');
