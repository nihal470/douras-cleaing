-- Add policies for authenticated admin users to manage bookings

-- Allow authenticated users to read all bookings
CREATE POLICY "Allow authenticated users to read all bookings"
ON public.bookings
FOR SELECT
TO authenticated
USING (true);

-- Allow authenticated users to update booking status
CREATE POLICY "Allow authenticated users to update bookings"
ON public.bookings
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);
