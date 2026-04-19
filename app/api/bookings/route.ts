import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    
    const {
      customer_name,
      customer_mobile,
      customer_location,
      preferred_date,
      workers_count,
      worker_gender,
      hours,
      service_type,
      total_price,
    } = body

    // Validate required fields
    if (!customer_name || !customer_mobile || !workers_count || !hours || !service_type || !total_price) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    const { data, error } = await supabase
      .from("bookings")
      .insert({
        customer_name,
        customer_mobile,
        customer_location: customer_location || null,
        preferred_date: preferred_date || null,
        workers_count,
        worker_gender: worker_gender || "male",
        hours,
        service_type,
        total_price,
        status: "pending",
      })
      .select()
      .single()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        { error: "Failed to create booking" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, booking: data })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json(
        { error: "Failed to fetch bookings" },
        { status: 500 }
      )
    }

    return NextResponse.json({ bookings: data })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
