-- Fictional data only. Safe to re-run.
insert into users (email, name) values ('demo@example.com', 'Demo User')
on conflict (email) do nothing;
