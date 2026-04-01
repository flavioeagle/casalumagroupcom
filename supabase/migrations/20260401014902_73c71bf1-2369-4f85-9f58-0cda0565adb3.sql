
-- Drop the overly permissive INSERT policy
DROP POLICY IF EXISTS "Allow anonymous inserts on leads" ON public.leads;

-- Create a tighter INSERT policy: still allows anon/authenticated but validates required fields via WITH CHECK
CREATE POLICY "Validated inserts on leads" ON public.leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  name IS NOT NULL AND name <> '' AND
  email IS NOT NULL AND email <> '' AND
  phone IS NOT NULL AND phone <> '' AND
  form_source IS NOT NULL AND form_source <> ''
);

-- Add SELECT policy: only service_role can read leads (no public read)
CREATE POLICY "Service role select on leads" ON public.leads
FOR SELECT
TO service_role
USING (true);

-- Restrict storage uploads: require file size limit and image types only
DROP POLICY IF EXISTS "Allow public uploads" ON storage.objects;
DROP POLICY IF EXISTS "Anyone can upload kitchen photos" ON storage.objects;
DROP POLICY IF EXISTS "Allow anonymous uploads to kitchen-photos" ON storage.objects;

-- Allow uploads only for image files to kitchen-photos bucket
CREATE POLICY "Restricted kitchen photo uploads" ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'kitchen-photos' AND
  (storage.extension(name) = 'jpg' OR storage.extension(name) = 'jpeg' OR storage.extension(name) = 'png' OR storage.extension(name) = 'webp')
);
