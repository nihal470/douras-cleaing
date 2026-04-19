-- Create contact_requests table for storing form submissions
CREATE TABLE IF NOT EXISTS contact_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_location TEXT,
  service_type TEXT NOT NULL,
  message TEXT,
  source TEXT DEFAULT 'contact_form', -- 'hero_form' or 'contact_form'
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'converted', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert contact requests (public form)
CREATE POLICY "Allow public to insert contact requests"
  ON contact_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Allow authenticated users (admin) to read all requests
CREATE POLICY "Allow authenticated to read contact requests"
  ON contact_requests
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users (admin) to update requests
CREATE POLICY "Allow authenticated to update contact requests"
  ON contact_requests
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_contact_requests_status ON contact_requests(status);
CREATE INDEX IF NOT EXISTS idx_contact_requests_created_at ON contact_requests(created_at DESC);
