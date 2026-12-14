-- Final price list. Safe to run once on a database that already has
-- supabase/setup.sql and 20261117140000_guest_checkout.sql.
-- order_items.product_id is not a foreign key, so real order lines keep
-- their saved product name. Only the seeded demo order is removed.
-- Running this again resets the 15 products' stock to 10.

delete from public.order_status_events where order_id = 'ord-demo-001';
delete from public.order_items where order_id = 'ord-demo-001';
delete from public.orders where id = 'ord-demo-001';

delete from public.products
where id not in (
  'steak-tbone',
  'steak-porterhouse',
  'steak-rump',
  'steak-ribeye',
  'steak-fillet',
  'steak-club',
  'steak-minute',
  'steak-tomahawk',
  'steak-fillet-net-fat',
  'espetada-beef-rump',
  'espetada-pork',
  'espetada-chicken',
  'biltong-beef',
  'other-patties',
  'other-sosaties'
);

do $$
declare
  constraint_name text;
begin
  for constraint_name in
    select con.conname
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace nsp on nsp.oid = rel.relnamespace
    where nsp.nspname = 'public'
      and rel.relname = 'products'
      and con.contype = 'c'
      and pg_get_constraintdef(con.oid) ilike '%category%'
  loop
    execute format('alter table public.products drop constraint %I', constraint_name);
  end loop;
end $$;

alter table public.products
  add constraint products_category_check
  check (category in ('steaks', 'biltong', 'espetadas', 'other'));

insert into public.products (
  id, name, category, description, price_cents, pack_size, weight_grams, cut_notes,
  image_hint, photo_url, stock_qty, low_stock_threshold, next_arrival_date, carcass_batch_id
) values
('steak-tbone', 'T-bone', 'steaks',
  'C-grade T-bone. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  21000, '1 kg pack', 1000, null, 'tbone', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-porterhouse', 'Porterhouse', 'steaks',
  'C-grade porterhouse. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  22000, '1 kg pack', 1000, null, 'porterhouse', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-rump', 'Rump', 'steaks',
  'C-grade rump. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  26000, '1 kg pack', 1000, null, 'rump', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-ribeye', 'Ribeye', 'steaks',
  'C-grade ribeye. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  29000, '1 kg pack', 1000, null, 'ribeye', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-fillet', 'Fillet', 'steaks',
  'C-grade fillet. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  32000, '1 kg pack', 1000, null, 'fillet', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-club', 'Club steak', 'steaks',
  'C-grade club steak. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  18000, '1 kg pack', 1000, null, 'club', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-minute', 'Minute steak', 'steaks',
  'C-grade minute steak. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  18000, '1 kg pack', 1000, null, 'minute', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-tomahawk', 'Tomahawk', 'steaks',
  'C-grade tomahawk. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  31000, '1 kg pack', 1000, null, 'tomahawk', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('steak-fillet-net-fat', 'Fillet in net fat', 'steaks',
  'C-grade fillet wrapped in caul fat. Pasture-raised, matured Drakensberger from our own cattle. Vacuum packed.',
  33000, '1 kg pack', 1000, 'Wrapped in caul fat', 'fillet-net', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('espetada-beef-rump', 'Beef rump espetada', 'espetadas',
  'Beef rump on a skewer.',
  16000, 'per pack', null, null, 'espetada-beef', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('espetada-pork', 'Pork espetada', 'espetadas',
  'Pork on a skewer.',
  11000, 'per pack', null, null, 'espetada-pork', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('espetada-chicken', 'Chicken espetada', 'espetadas',
  'Chicken on a skewer.',
  13000, 'per pack', null, null, 'espetada-chicken', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('biltong-beef', 'Beef biltong', 'biltong',
  'Beef biltong from the butchery.',
  35000, '1 kg', 1000, null, 'biltong', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('other-patties', 'Beef patties', 'other',
  'Beef patties.',
  17000, '1 kg pack', 1000, null, 'patties', null, 10, 3, '2027-01-15T08:00:00+02:00', null),
('other-sosaties', 'Sosaties', 'other',
  'Sosaties.',
  21000, '1 kg pack', 1000, null, 'sosaties', null, 10, 3, '2027-01-15T08:00:00+02:00', null)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  price_cents = excluded.price_cents,
  pack_size = excluded.pack_size,
  weight_grams = excluded.weight_grams,
  cut_notes = excluded.cut_notes,
  image_hint = excluded.image_hint,
  photo_url = excluded.photo_url,
  stock_qty = excluded.stock_qty,
  low_stock_threshold = excluded.low_stock_threshold,
  next_arrival_date = excluded.next_arrival_date,
  carcass_batch_id = excluded.carcass_batch_id,
  updated_at = now();
