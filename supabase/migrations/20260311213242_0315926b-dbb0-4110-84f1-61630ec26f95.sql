
insert into storage.buckets (id, name, public) values ('kitchen-photos', 'kitchen-photos', true);

CREATE POLICY "Allow anonymous uploads to kitchen-photos"
ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (bucket_id = 'kitchen-photos');

CREATE POLICY "Allow public read on kitchen-photos"
ON storage.objects
FOR SELECT
TO anon, authenticated
USING (bucket_id = 'kitchen-photos');
