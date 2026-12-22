-- Counts Maya's replies and spoken lines so a bot can't run up the Claude or ElevenLabs bill.
-- Called only by the Next.js API routes with the service-role key. RLS is on with no policies,
-- and the public API roles can't run the function.
create table if not exists public.maya_usage (
  bucket text primary key,
  used integer not null default 0,
  expires_at timestamptz not null
);

alter table public.maya_usage enable row level security;

-- Takes one use if every limit has room. Returns 'ok', or the limit that is full: 'visitor', 'day' or 'month'.
-- A refused call uses nothing, so a blocked visitor can't spend the whole site's allowance.
create or replace function public.maya_take(
  p_kind text,
  p_visitor text,
  p_visitor_day integer,
  p_site_day integer,
  p_site_month integer
) returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_now timestamp := now() at time zone 'America/Los_Angeles';
  v_day text := to_char(v_now, 'YYYY-MM-DD');
  v_visitor text := p_kind || ':visitor:' || v_day || ':' || p_visitor;
  v_site_day text := p_kind || ':day:' || v_day;
  v_site_month text := p_kind || ':month:' || to_char(v_now, 'YYYY-MM');
begin
  -- One caller at a time per kind, so simultaneous requests can't slip past a limit.
  perform pg_advisory_xact_lock(hashtext('maya_take:' || p_kind));
  delete from public.maya_usage where expires_at < now();

  if coalesce((select used from public.maya_usage where bucket = v_site_month), 0) >= p_site_month then return 'month'; end if;
  if coalesce((select used from public.maya_usage where bucket = v_site_day), 0) >= p_site_day then return 'day'; end if;
  if coalesce((select used from public.maya_usage where bucket = v_visitor), 0) >= p_visitor_day then return 'visitor'; end if;

  insert into public.maya_usage as u (bucket, used, expires_at) values
    (v_visitor, 1, now() + interval '2 days'),
    (v_site_day, 1, now() + interval '40 days'),
    (v_site_month, 1, now() + interval '400 days')
  on conflict (bucket) do update set used = u.used + 1;
  return 'ok';
end;
$$;

revoke execute on function public.maya_take(text, text, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.maya_take(text, text, integer, integer, integer) to service_role;
