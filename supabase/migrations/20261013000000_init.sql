-- ikinci-el: Strapi (bootcamp.akbolat.net) yerine Supabase şeması.
-- Tarayıcı supabase-js ile doğrudan konuşur; güvenlik RLS ile sağlanır.

create table public.categories (
  id bigint generated always as identity primary key,
  name text not null unique
);
create table public.brands (
  id bigint generated always as identity primary key,
  name text not null unique
);
create table public.colors (
  id bigint generated always as identity primary key,
  name text not null unique
);
create table public.using_statuses (
  id bigint generated always as identity primary key,
  name text not null unique
);

create table public.products (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  category_id bigint not null references public.categories(id),
  brand text,
  color text,
  status text,
  price numeric(12,2) not null check (price >= 0),
  is_offerable boolean not null default false,
  is_sold boolean not null default false,
  image_url text,
  -- null = demo ürün (seed)
  user_id uuid references auth.users(id) on delete cascade default auth.uid(),
  created_at timestamptz not null default now()
);
create index on public.products (category_id);
create index on public.products (user_id);

create table public.offers (
  id bigint generated always as identity primary key,
  product_id bigint not null references public.products(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  offer_price numeric(12,2) not null check (offer_price > 0),
  -- null = bekliyor, true = onaylandı, false = reddedildi
  is_status boolean,
  created_at timestamptz not null default now(),
  unique (product_id, user_id)
);
create index on public.offers (user_id);

alter table public.categories enable row level security;
alter table public.brands enable row level security;
alter table public.colors enable row level security;
alter table public.using_statuses enable row level security;
alter table public.products enable row level security;
alter table public.offers enable row level security;

create policy "lookup okunur" on public.categories for select using (true);
create policy "lookup okunur" on public.brands for select using (true);
create policy "lookup okunur" on public.colors for select using (true);
create policy "lookup okunur" on public.using_statuses for select using (true);

create policy "ürünler herkese açık" on public.products for select using (true);
create policy "kendi ürününü ekle" on public.products for insert to authenticated
  with check (user_id = auth.uid() and is_sold = false);
create policy "kendi ürününü güncelle" on public.products for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "kendi ürününü sil" on public.products for delete to authenticated
  using (user_id = auth.uid());

create policy "teklifi veren veya ürün sahibi görür" on public.offers for select to authenticated
  using (
    user_id = auth.uid()
    or exists (select 1 from public.products p where p.id = product_id and p.user_id = auth.uid())
  );
create policy "teklif ver" on public.offers for insert to authenticated
  with check (
    user_id = auth.uid()
    and is_status is null
    and exists (
      select 1 from public.products p
      where p.id = product_id and p.is_offerable and not p.is_sold
        and p.user_id is distinct from auth.uid()
    )
  );
create policy "ürün sahibi teklifi yanıtlar" on public.offers for update to authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.user_id = auth.uid()));
create policy "teklifi geri çek" on public.offers for delete to authenticated
  using (user_id = auth.uid());

-- Ürün sahibi teklifte yalnızca onay/ret alanını değiştirebilir.
revoke update on public.offers from anon, authenticated;
grant update (is_status) on public.offers to authenticated;

-- Satın alma: alıcı başkasının ürününü "satıldı" yapabilmeli; bunu RLS yerine dar bir fonksiyon yapar.
create function public.buy_product(p_id bigint)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  updated int;
begin
  if auth.uid() is null then
    raise exception 'giriş gerekli';
  end if;
  update public.products
     set is_sold = true
   where id = p_id
     and not is_sold
     and user_id is distinct from auth.uid();
  get diagnostics updated = row_count;
  return updated = 1;
end;
$$;
revoke execute on function public.buy_product(bigint) from public, anon;
grant execute on function public.buy_product(bigint) to authenticated;

-- Ürün görselleri: herkese açık okunur, kullanıcı yalnızca kendi klasörüne yazar.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images', 'product-images', true, 5242880,
        array['image/png', 'image/jpeg', 'image/webp', 'image/gif']);

create policy "kendi klasörüne görsel yükle" on storage.objects for insert to authenticated
  with check (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "kendi görselini sil" on storage.objects for delete to authenticated
  using (bucket_id = 'product-images' and (storage.foldername(name))[1] = auth.uid()::text);
