-- Add Yoga, Behind The Scenes and Actor / Actress portfolio categories
-- (Sanjay, 2026-12-23). Widens the category check constraint only.
alter table public.portfolio_items
  drop constraint if exists portfolio_items_category_check;

alter table public.portfolio_items
  add constraint portfolio_items_category_check check (category in (
    'Salon','Jewellery','Gym','Sports','Education','Influencers / Creators',
    'Devotional / Astrology','Workshop / Events','Music','Automobiles',
    'Studio Shoots','UGC Videos','Fashion','Podcast','AI Videos',
    'Clothing Brand / Manufacturer','Hospitality','Real Estate',
    'Yoga','Behind The Scenes','Actor / Actress'
  ));
