CREATE TABLE public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  specialty text NOT NULL,
  professionals text NOT NULL,
  monthly_revenue text NOT NULL,
  site_or_instagram text NOT NULL,
  name text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX demo_requests_created_at_idx ON public.demo_requests (created_at DESC);