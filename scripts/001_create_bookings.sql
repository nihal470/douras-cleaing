-- Create bookings table for Douras Cleaning Services
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  
  -- Customer information
  customer_name TEXT NOT NULL,
  customer_mobile TEXT NOT NULL,
  customer_location TEXT,
  
  -- Booking details
  workers INTEGER NOT NULL DEFAULT 1,
  worker_gender TEXT NOT NULL DEFAULT 'male' CHECK (worker_gender IN ('male', 'female')),
  hours INTEGER NOT NULL DEFAULT 2,
  service_type TEXT NOT NULL DEFAULT 'without' CHECK (service_type IN ('without', 'with')),
  preferred_date DATE,
  
  -- Pricing
  rate_per_hour INTEGER NOT NULL,
  total_price INTEGER NOT NULL,
  
  -- Status
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  
  -- Notes
  notes TEXT
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON public.bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_mobile ON public.bookings(customer_mobile);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (no auth required for booking submissions)
-- Allow anyone to insert bookings (customers don't need to be logged in)
CREATE POLICY "Anyone can create bookings" 
  ON public.bookings 
  FOR INSERT 
  WITH CHECK (true);

-- Allow reading bookings (for admin dashboard - can be restricted later)
CREATE POLICY "Allow reading all bookings" 
  ON public.bookings 
  FOR SELECT 
  USING (true);

-- Allow updating bookings (for admin status changes)
CREATE POLICY "Allow updating bookings" 
  ON public.bookings 
  FOR UPDATE 
  USING (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON public.bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
