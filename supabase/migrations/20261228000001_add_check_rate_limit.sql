create function public.check_rate_limit (p_ip text) 
returns boolean
language sql
as $$ 
    insert into public.rate_limits(ip, tries, first_request) 
    values (p_ip, 1, now())
    on conflict(ip) do update
    set 
        tries = case when rate_limits.first_request <= now() - interval '10 minutes'
            then 1
            else rate_limits.tries + 1 end,
        first_request = case when rate_limits.first_request <= now() - interval '10 minutes'
            then now()
            else rate_limits.first_request end
    returning tries <= 5;
$$;

revoke execute on function public.check_rate_limit(text) from public, anon, authenticated;
grant execute on function public.check_rate_limit(text) to service_role;