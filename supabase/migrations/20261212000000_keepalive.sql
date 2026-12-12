-- Free Supabase projects are paused after a stretch of low activity.
-- ikinci-el lost its real traffic; a single anonymous GET per day is the same
-- pattern that got the kadikoy-bak project paused on 2026-12-03/04.
-- The keep-alive workflow now calls this RPC, which writes a row every day.

CREATE TABLE IF NOT EXISTS public.keepalive (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pinged_at  timestamptz NOT NULL DEFAULT now(),
  source     text NOT NULL DEFAULT 'github-actions'
);

-- RLS on with no policies: nobody reads or writes the table directly.
ALTER TABLE public.keepalive ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.keepalive FROM anon, authenticated;

CREATE OR REPLACE FUNCTION public.keepalive_ping()
RETURNS TABLE (pinged_at timestamptz, rows_kept bigint)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_at timestamptz;
BEGIN
  INSERT INTO public.keepalive DEFAULT VALUES RETURNING keepalive.pinged_at INTO v_at;

  -- Keep the table tiny: only the last 30 pings.
  DELETE FROM public.keepalive
  WHERE id <= (SELECT max(id) - 30 FROM public.keepalive);

  RETURN QUERY SELECT v_at, (SELECT count(*) FROM public.keepalive);
END;
$$;

REVOKE ALL ON FUNCTION public.keepalive_ping() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.keepalive_ping() TO anon;
