-- Fix RLS to allow anonymous inserts for contact_requests table
-- The issue is that 'anon' role needs explicit permission

-- First, drop all existing policies on contact_requests
DROP POLICY IF EXISTS "contact_requests_public_insert" ON contact_requests;
DROP POLICY IF EXISTS "contact_requests_allow_public_insert" ON contact_requests;
DROP POLICY IF EXISTS "Allow public to submit contact requests" ON contact_requests;
DROP POLICY IF EXISTS "Allow anonymous to insert contact requests" ON contact_requests;
DROP POLICY IF EXISTS "contact_requests_admin_select" ON contact_requests;
DROP POLICY IF EXISTS "contact_requests_admin_update" ON contact_requests;
DROP POLICY IF EXISTS "Allow authenticated users to view contact requests" ON contact_requests;
DROP POLICY IF EXISTS "Allow authenticated users to update contact requests" ON contact_requests;

-- Ensure RLS is enabled
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

-- Grant usage on the table to anon role
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON contact_requests TO anon;
GRANT SELECT, UPDATE, DELETE ON contact_requests TO authenticated;

-- Create policy for anonymous users to insert
CREATE POLICY "anon_insert_contact_requests" 
ON contact_requests 
FOR INSERT 
TO anon
WITH CHECK (true);

-- Create policy for authenticated users to read
CREATE POLICY "auth_select_contact_requests" 
ON contact_requests 
FOR SELECT 
TO authenticated
USING (true);

-- Create policy for authenticated users to update
CREATE POLICY "auth_update_contact_requests" 
ON contact_requests 
FOR UPDATE 
TO authenticated
USING (true)
WITH CHECK (true);

-- Also fix the bookings table while we're at it
DROP POLICY IF EXISTS "bookings_public_insert" ON bookings;
DROP POLICY IF EXISTS "Allow public to submit bookings" ON bookings;
DROP POLICY IF EXISTS "bookings_admin_select" ON bookings;
DROP POLICY IF EXISTS "bookings_admin_update" ON bookings;

GRANT INSERT ON bookings TO anon;
GRANT SELECT, UPDATE, DELETE ON bookings TO authenticated;

CREATE POLICY "anon_insert_bookings" 
ON bookings 
FOR INSERT 
TO anon
WITH CHECK (true);

CREATE POLICY "auth_select_bookings" 
ON bookings 
FOR SELECT 
TO authenticated
USING (true);

CREATE POLICY "auth_update_bookings" 
ON bookings 
FOR UPDATE 
TO authenticated
USING (true)
WITH CHECK (true);
