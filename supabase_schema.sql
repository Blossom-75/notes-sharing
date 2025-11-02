-- Run this in Supabase SQL editor
create extension if not exists "pgcrypto";

create table profiles (
  id uuid references auth.users on delete cascade,
  full_name text,
  role text,
  avatar_url text,
  created_at timestamptz default now(),
  primary key(id)
);

create table records (
  id uuid primary key default gen_random_uuid(),
  owner uuid references profiles(id) on delete cascade,
  title text,
  description text,
  public boolean default false,
  metadata jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
