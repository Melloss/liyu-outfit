-- Migration: add "couples" and "wedding" product categories.
-- Run this once in the Supabase SQL Editor if your `products` table was
-- created before these categories existed.

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check
  check (category in ('women', 'men', 'kids', 'couples', 'wedding'));
