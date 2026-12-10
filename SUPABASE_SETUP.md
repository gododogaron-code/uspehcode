# Подключение бесплатной облачной базы Supabase (0 ₽ навсегда)

Чтобы аккаунты детей сохранялись в облаке (дети могли заходить с телефона/планшета дома, а вы видели всех учеников, их достижения и контрольные работы в Админ-панели):

## Шаг 1. Создайте бесплатный проект в Supabase
1. Зайдите на [https://supabase.com](https://supabase.com) и нажмите **Start your project** (бесплатный тариф Free: 500 МБ, до 50 000 пользователей — 0 ₽).
2. Создайте новый проект (например, `uspehcode`).

## Шаг 2. Создайте таблицу (1 клик)
1. В левом меню Supabase откройте **SQL Editor** → **New query**.
2. Вставьте этот SQL-код и нажмите **Run**:

```sql
create table if not exists public.student_profiles (
  id text primary key,
  name text not null,
  pin text not null default '',
  xp integer not null default 0,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.student_profiles enable row level security;

create policy "Allow public read/write for UspehCode"
  on public.student_profiles
  for all
  using (true)
  with check (true);
```

## Шаг 3. Подключите ключи к UspehCode
1. В Supabase откройте **Project Settings → API**.
2. Скопируйте **Project URL** и **anon public key**.
3. В папке `d:\проекты\pykids` создайте файл `.env` (можно скопировать из `.env.example`) и вставьте:
   ```env
   VITE_SUPABASE_URL=https://ваш-проект.supabase.co
   VITE_SUPABASE_ANON_KEY=ваш-длиннный-anon-ключ
   VITE_ADMIN_PASSWORD=ваш-секретный-пароль-админа
   ```
4. Пересоберите проект командой `npm run build` и выгрузите папку `dist/` на **Netlify** / **GitHub Pages** (или добавьте те же переменные окружения прямо в настройки сайта на Netlify).

Готово! Теперь каждый ученик может зайти из дома по своему имени и 4-значному PIN-коду, а вы видите всех детей онлайн в **Админ-панели**!
