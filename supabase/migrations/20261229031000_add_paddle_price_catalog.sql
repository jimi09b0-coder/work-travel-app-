-- Paddle catalog mapping. Price IDs are filled only after the merchant account is approved
-- and products/prices are created in the Paddle dashboard.
alter table public.billing_plans
  add column if not exists paddle_price_id text unique;

insert into public.billing_plans (id, name, description, amount_minor, currency, billing_interval, features, is_active, display_order)
values
  ('free', '{"ar":"مجاني","fr":"Gratuit","en":"Free"}', '{"ar":"الأساسيات للبدء","fr":"Les essentiels pour commencer","en":"Core features to get started"}', 0, 'USD', 'month', '["global_job_search","basic_profile","application_tracking"]'::jsonb, true, 0),
  ('plus_monthly', '{"ar":"بلس","fr":"Plus","en":"Plus"}', '{"ar":"أدوات إضافية للبحث والمتابعة","fr":"Outils avancés de recherche et de suivi","en":"Enhanced job search and tracking tools"}', 0, 'USD', 'month', '["saved_searches","job_alerts","cv_tools"]'::jsonb, false, 1),
  ('pro_monthly', '{"ar":"احترافي","fr":"Pro","en":"Pro"}', '{"ar":"مجموعة أدوات WorkWay المتقدمة","fr":"La suite avancée WorkWay","en":"The advanced WorkWay toolkit"}', 0, 'USD', 'month', '["all_plus_features","advanced_ai_tools","priority_support"]'::jsonb, false, 2)
on conflict (id) do nothing;

comment on column public.billing_plans.paddle_price_id is
  'Paddle price ID (pri_...). Configure only after Paddle seller approval; never accept from browser input.';
