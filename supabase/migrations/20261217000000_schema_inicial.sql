create extension if not exists pgcrypto;
create table if not exists settings(key text primary key, value jsonb not null default '{}');
create table if not exists menu_items(id uuid primary key default gen_random_uuid(), label text not null, href text not null, sort int default 0, visible boolean default true);
create table if not exists services(id uuid primary key default gen_random_uuid(), name text not null, description text, sort int default 0, visible boolean default true);
create table if not exists plans(id text primary key, name text not null, price numeric not null, features jsonb default '[]', featured boolean default false, sort int default 0);
create table if not exists avulso_items(id uuid primary key default gen_random_uuid(), name text not null, price_label text not null, sort int default 0);
create table if not exists portfolio_items(id uuid primary key default gen_random_uuid(), youtube_id text not null check (youtube_id ~ '^[A-Za-z0-9_-]{11}$'), title text, category text, sort int default 0, visible boolean default true, is_example boolean default false);
create table if not exists testimonials(id uuid primary key default gen_random_uuid(), name text not null, role text, text text not null, sort int default 0, visible boolean default true, is_example boolean default false);
create table if not exists faqs(id uuid primary key default gen_random_uuid(), question text not null, answer text not null, sort int default 0, visible boolean default true);
create table if not exists bookings(id uuid primary key default gen_random_uuid(), name text not null, contact text not null, plan text not null, estimated_value numeric, date date not null, time time not null, status text not null default 'solicitado' check (status in ('solicitado','confirmado','entregue','cancelado')), paid boolean default false, notes text, created_at timestamptz default now());
create unique index if not exists bookings_slot_unique on bookings(date,time) where status <> 'cancelado';
create table if not exists leads(id uuid primary key default gen_random_uuid(), name text, contact text not null, origin text, created_at timestamptz default now());
alter table settings enable row level security;
alter table menu_items enable row level security;
alter table services enable row level security;
alter table plans enable row level security;
alter table avulso_items enable row level security;
alter table portfolio_items enable row level security;
alter table testimonials enable row level security;
alter table faqs enable row level security;
alter table bookings enable row level security;
alter table leads enable row level security;
-- Leitura pública só do conteúdo; escrita apenas via service role (API routes) / admin autenticado.
create policy "leitura publica" on menu_items for select using (visible);
create policy "leitura publica" on services for select using (visible);
create policy "leitura publica" on plans for select using (true);
create policy "leitura publica" on avulso_items for select using (true);
create policy "leitura publica" on portfolio_items for select using (visible);
create policy "leitura publica" on testimonials for select using (visible);
create policy "leitura publica" on faqs for select using (visible);
create policy "leitura publica" on settings for select using (true);
-- bookings/leads: sem policy pública; inserção e leitura só pela API com service role.
insert into plans(id,name,price,features,featured,sort) values
 ('basico','Básico',150,'["4 vídeos/mês até 10 min","Cortes e transições simples","Edição básica de áudio"]',false,1),
 ('intermediario','Intermediário',300,'["8 vídeos/mês até 15 min","Efeitos, transições e zooms","Legendas simples","2 thumbnails"]',true,2),
 ('profissional','Profissional',500,'["12 vídeos/mês até 20 min","Efeitos especiais","Legendas e animações","4 thumbnails"]',false,3)
on conflict (id) do nothing;
insert into portfolio_items(youtube_id,title,category,sort) values
 ('JI0NRWcocLc','Trabalho recente 1','YouTube',1),('m8db4wpkre0','Trabalho recente 2','YouTube',2),('fdhgCXtHDs8','Trabalho recente 3','YouTube',3)
on conflict do nothing;
insert into testimonials(name,role,text,is_example,sort) values
 ('Cliente exemplo','Canal de games','Exemplo editável no admin: a edição subiu o nível do canal.',true,1),
 ('Cliente exemplo 2','Streamer','Exemplo editável no admin: cortes de live rápidos e no ponto.',true,2)
on conflict do nothing;
insert into settings(key,value) values ('horarios','{"seg_sex":"09:00-18:00","sab":"09:00-13:00","dom":"fechado"}')
on conflict (key) do nothing;
