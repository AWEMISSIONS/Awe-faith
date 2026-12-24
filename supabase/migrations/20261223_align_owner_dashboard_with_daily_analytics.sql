CREATE OR REPLACE FUNCTION public.awe_owner_dashboard(p_days integer DEFAULT 30)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  result jsonb;
  days_back integer;
BEGIN
  IF auth.uid() IS NULL
     OR lower(coalesce(auth.jwt()->>'email', '')) <> 'heath.tolley@gmail.com' THEN
    RAISE EXCEPTION 'Access denied' USING errcode = '42501';
  END IF;

  days_back := greatest(1, least(coalesce(p_days, 30), 365));

  SELECT jsonb_build_object(
    'summary', (
      SELECT jsonb_build_object(
        'opens', count(*) FILTER (WHERE event_name = 'app_open'),
        'unique_devices', count(DISTINCT device_id) FILTER (WHERE event_name = 'app_open'),
        'quiz_starts', count(*) FILTER (WHERE event_name IN ('game_start', 'quiz_start')),
        'quiz_completions', count(*) FILTER (WHERE event_name IN ('game_complete', 'quiz_complete')),
        'replays', count(*) FILTER (WHERE event_name = 'quiz_replay')
      )
      FROM awe_analytics.daily_events
      WHERE event_date >= current_date - (days_back - 1)
    ),
    'apps', coalesce((
      SELECT jsonb_agg(row_to_json(t))
      FROM (
        SELECT app_id,
          count(*) FILTER (WHERE event_name = 'app_open') AS opens,
          count(DISTINCT device_id) FILTER (WHERE event_name = 'app_open') AS devices,
          count(*) FILTER (WHERE event_name IN ('game_complete', 'quiz_complete')) AS completed
        FROM awe_analytics.daily_events
        WHERE event_date >= current_date - (days_back - 1)
        GROUP BY app_id
        ORDER BY opens DESC, app_id
      ) t
    ), '[]'::jsonb),
    'daily', coalesce((
      SELECT jsonb_agg(row_to_json(t))
      FROM (
        SELECT event_date AS day,
          count(*) FILTER (WHERE event_name = 'app_open') AS opens,
          count(DISTINCT device_id) FILTER (WHERE event_name = 'app_open') AS devices
        FROM awe_analytics.daily_events
        WHERE event_date >= current_date - (days_back - 1)
        GROUP BY event_date
        ORDER BY event_date
      ) t
    ), '[]'::jsonb),
    'sections', coalesce((
      SELECT jsonb_agg(row_to_json(t))
      FROM (
        SELECT app_id, resource_id,
          count(*) FILTER (WHERE event_name IN ('game_start', 'quiz_start')) AS starts,
          count(*) FILTER (WHERE event_name IN ('game_complete', 'quiz_complete')) AS completed,
          count(*) FILTER (WHERE event_name = 'quiz_replay') AS replays,
          count(*) FILTER (WHERE event_name = 'resource_open') AS opens
        FROM awe_analytics.daily_events
        WHERE event_date >= current_date - (days_back - 1)
          AND resource_id IS NOT NULL
        GROUP BY app_id, resource_id
        ORDER BY completed DESC, starts DESC, app_id, resource_id
        LIMIT 100
      ) t
    ), '[]'::jsonb)
  ) INTO result;

  RETURN result;
END;
$function$;
