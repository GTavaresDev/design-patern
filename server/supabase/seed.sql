insert into public.services (id, name)
values
  (1, 'Corte de cabelo'),
  (2, 'Barba'),
  (3, 'Manicure'),
  (4, 'Pedicure'),
  (5, 'Maquiagem')
on conflict (id) do update set name = excluded.name;

select setval(pg_get_serial_sequence('public.services', 'id'),
  greatest((select max(id) from public.services), 1));
