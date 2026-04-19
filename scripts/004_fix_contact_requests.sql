-- Fix contact_requests table - make service_type nullable and ensure RLS policies work

-- Make service_type nullable
ALTER TABLE contact_requests ALTER COLUMN service_type DROP NOT NULL;

-- Drop existing policies if they exist and recreate
DROP POLICY IF EXISTS "Allow public to insert contact requests" ON contact_requests;
DROP POLICY IF EXISTS "Allow authenticated to read contact requests" ON contact_requests;
DROP POLICY IF EXISTS "Allow authenticated to update contact requests" ON contact_requests;

-- Allow anyone to insert contact requests (public form) - using 'public' role for anonymous access
CREATE POLICY "contact_requests_insert_public"
  ON contact_requests
  FOR INSERT
  TO public
  WITH CHECK (true);

-- Allow authenticated users (admin) to read all requests
CREATE POLICY "contact_requests_select_authenticated"
  ON contact_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users (admin) to update requests
CREATE POLICY "contact_requests_update_authenticated"
  ON contact_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);
