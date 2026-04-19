import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AdminDashboard } from '@/components/admin-dashboard'

export default async function AdminPage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Fetch bookings
  const { data: bookings, error: bookingsError } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })

  if (bookingsError) {
    console.error('Error fetching bookings:', bookingsError)
  }

  // Fetch contact requests
  const { data: contactRequests, error: contactError } = await supabase
    .from('contact_requests')
    .select('*')
    .order('created_at', { ascending: false })

  if (contactError) {
    console.error('Error fetching contact requests:', contactError)
  }

  return (
    <AdminDashboard 
      bookings={bookings || []} 
      contactRequests={contactRequests || []}
      userEmail={user.email || ''} 
    />
  )
}
