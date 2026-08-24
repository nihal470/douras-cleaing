"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLanguage } from "@/lib/i18n/language-context"
import { 
  Users, 
  Clock, 
  SprayCanIcon as Spray, 
  Package, 
  Phone, 
  MessageCircle,
  CheckCircle,
  Shield,
  ThumbsUp,
  Calendar,
  MapPin,
  User,
  Sparkles,
  Calculator,
  UserCircle
} from "lucide-react"

type BookingStep = "calculate" | "form"

export function BookingCalculator() {
  const { t } = useLanguage()
  const [step, setStep] = useState<BookingStep>("calculate")
  const [workers, setWorkers] = useState(2)
  const [customWorkers, setCustomWorkers] = useState("")
  const [hours, setHours] = useState(2)
  const [serviceType, setServiceType] = useState<"without" | "with">("without")
  const [workerGender, setWorkerGender] = useState<"male" | "female">("male")
  const [showPrice, setShowPrice] = useState(false)
  
  // Form fields
  const [name, setName] = useState("")
  const [mobile, setMobile] = useState("")
  const [location, setLocation] = useState("")
  const [date, setDate] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const rates = {
    without: 25,
    with: 35
  }

  const actualWorkers = customWorkers ? parseInt(customWorkers) || workers : workers
  const minHours = actualWorkers === 1 ? 4 : 2
  const totalPrice = actualWorkers * hours * rates[serviceType]

  const handleGetPrice = () => {
    setShowPrice(true)
  }

  const handleBookNow = () => {
    setStep("form")
  }

  const handleWhatsAppBook = async () => {
    setIsSubmitting(true)
    
    try {
      // Save booking to Supabase
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_name: name,
          customer_mobile: mobile,
          customer_location: location || null,
          preferred_date: date || null,
          workers_count: actualWorkers,
          worker_gender: workerGender,
          hours: hours,
          service_type: serviceType === "with" ? "with_material" : "without_material",
          total_price: totalPrice,
        }),
      })

      if (!response.ok) {
        console.error("Failed to save booking")
      }
    } catch (error) {
      console.error("Error saving booking:", error)
    }

    // Continue to WhatsApp regardless of save result
    const serviceLabel = serviceType === "with" ? "With Materials" : "Without Materials"
    const genderLabel = workerGender === "male" ? "Male" : "Female"
    const message = `Hello Douras! I'd like to book a cleaning service:

*Booking Details:*
- Workers: ${actualWorkers} (${genderLabel})
- Hours: ${hours}
- Service: ${serviceLabel}
- Total Price: QR ${totalPrice}

*Customer Information:*
- Name: ${name}
- Mobile: ${mobile}${location ? `\n- Location: ${location}` : ""}${date ? `\n- Preferred Date: ${date}` : ""}

Please confirm my booking. Thank you!`

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://api.whatsapp.com/send?phone=97450232247&text=${encodedMessage}`, "_blank")
    
    setIsSubmitting(false)
  }

  const workerOptions = [1, 2, 3, 4]
  const hourOptions = [2, 3, 4, 5, 6, 7, 8]

  return (
    <section id="calculator" className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16 md:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-accent/10 rounded-full blur-[100px]" />
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: '24px 24px',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Calculator className="h-4 w-4" />
            {t('calc.eyebrow')}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
            {t('calc.title')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('calc.subtitle')}
          </p>
        </div>

        {/* Calculator Card */}
        <div className="bg-card rounded-2xl shadow-xl border p-6 md:p-8">
          {step === "calculate" ? (
            <>
              {/* Step 1: Calculator */}
              <div className="space-y-8">
                {/* Workers Selection */}
                <div>
                  <Label className="text-base font-semibold mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-primary" />
                    {t('calc.workers')}
                  </Label>
                  <div className="flex flex-wrap gap-3 mt-3">
                    {workerOptions.map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          setWorkers(num)
                          setCustomWorkers("")
                          setShowPrice(false)
                          // Set minimum hours based on worker count
                          if (num === 1 && hours < 4) {
                            setHours(4)
                          } else if (num >= 2 && hours < 2) {
                            setHours(2)
                          }
                        }}
                        className={`h-12 w-12 rounded-xl font-semibold text-lg transition-all ${
                          workers === num && !customWorkers
                            ? "bg-primary text-primary-foreground shadow-lg scale-105"
                            : "bg-muted hover:bg-muted/80 text-foreground"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{t('calc.or')}</span>
                      <Input
                        type="number"
                        placeholder={t('calc.custom')}
                        value={customWorkers}
                        onChange={(e) => {
                          const val = e.target.value
                          setCustomWorkers(val)
                          setShowPrice(false)
                          const numWorkers = parseInt(val)
                          // Set minimum hours based on worker count
                          if (numWorkers === 1 && hours < 4) {
                            setHours(4)
                          } else if (numWorkers >= 2 && hours < 2) {
                            setHours(2)
                          }
                        }}
                        className="w-24 h-12 text-center font-semibold"
                        min={1}
                      />
                    </div>
                  </div>
                </div>

                {/* Worker Gender Selection */}
                <div>
                  <Label className="text-base font-semibold mb-3 flex items-center gap-2">
                    <UserCircle className="h-5 w-5 text-primary" />
                    {t('calc.workerPref')}
                  </Label>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <button
                      onClick={() => {
                        setWorkerGender("male")
                        setShowPrice(false)
                      }}
                      className={`relative p-4 rounded-xl border-2 text-center transition-all ${
                        workerGender === "male"
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      {workerGender === "male" && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                          <svg className="h-6 w-6 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="7" r="4" />
                            <path d="M5.5 21v-2a7 7 0 0 1 13 0v2" />
                          </svg>
                        </div>
                        <span className="font-semibold text-foreground">{t('calc.male')}</span>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        setWorkerGender("female")
                        setShowPrice(false)
                      }}
                      className={`relative p-4 rounded-xl border-2 text-center transition-all ${
                        workerGender === "female"
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      {workerGender === "female" && (
                        <div className="absolute top-2 right-2">
                          <CheckCircle className="h-4 w-4 text-primary" />
                        </div>
                      )}
                      <div className="flex flex-col items-center gap-2">
                        <div className="h-12 w-12 rounded-full bg-pink-100 flex items-center justify-center">
                          <svg className="h-6 w-6 text-pink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="7" r="4" />
                            <path d="M5.5 21v-2a7 7 0 0 1 13 0v2" />
                          </svg>
                        </div>
                        <span className="font-semibold text-foreground">{t('calc.female')}</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Hours Selection */}
                <div>
                  <Label className="text-base font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Duration (Hours)
                    <span className="text-sm font-normal text-muted-foreground ml-2">
                      Min. {minHours} hours{actualWorkers === 1 ? " (1 worker)" : ""}
                    </span>
                  </Label>
                  <div className="flex flex-wrap gap-3 mt-3">
                    {hourOptions.filter((num) => num >= minHours).map((num) => (
                      <button
                        key={num}
                        onClick={() => {
                          setHours(num)
                          setShowPrice(false)
                        }}
                        className={`h-12 w-12 rounded-xl font-semibold text-lg transition-all ${
                          hours === num
                            ? "bg-primary text-primary-foreground shadow-lg scale-105"
                            : "bg-muted hover:bg-muted/80 text-foreground"
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service Type */}
                <div>
                  <Label className="text-base font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    Service Type
                  </Label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                    {/* Without Material */}
                    <button
                      onClick={() => {
                        setServiceType("without")
                        setShowPrice(false)
                      }}
                      className={`relative p-5 rounded-xl border-2 text-left transition-all ${
                        serviceType === "without"
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      {serviceType === "without" && (
                        <div className="absolute top-3 right-3">
                          <CheckCircle className="h-5 w-5 text-primary" />
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                          <Spray className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">Without Material</h4>
                          <p className="text-sm text-muted-foreground">You provide supplies</p>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary mt-3">
                        QR 25<span className="text-sm font-normal text-muted-foreground">/hr per worker</span>
                      </div>
                    </button>

                    {/* With Material */}
                    <button
                      onClick={() => {
                        setServiceType("with")
                        setShowPrice(false)
                      }}
                      className={`relative p-5 rounded-xl border-2 text-left transition-all ${
                        serviceType === "with"
                          ? "border-primary bg-primary/5 shadow-lg"
                          : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      {serviceType === "with" && (
                        <div className="absolute top-3 right-3">
                          <CheckCircle className="h-5 w-5 text-primary" />
                        </div>
                      )}
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center">
                          <Package className="h-5 w-5 text-accent-foreground" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">With Material</h4>
                          <p className="text-sm text-muted-foreground">We bring everything</p>
                        </div>
                      </div>
                      <div className="text-2xl font-bold text-primary mt-3">
                        QR 35<span className="text-sm font-normal text-muted-foreground">/hr per worker</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Price Display */}
                {showPrice && (
                  <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 rounded-xl p-6 border border-primary/20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Estimated Total</p>
                        <p className="text-4xl font-bold text-primary">
                          QR {totalPrice}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">
                          {actualWorkers} worker{actualWorkers > 1 ? "s" : ""} x {hours} hours x QR {rates[serviceType]}
                        </p>
                      </div>
                      <Button 
                        size="lg" 
                        onClick={handleBookNow}
                        className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-14 text-lg"
                      >
                        <MessageCircle className="mr-2 h-5 w-5" />
                        Book Now
                      </Button>
                    </div>
                  </div>
                )}

                {/* Get Price Button */}
                {!showPrice && (
                  <Button 
                    size="lg" 
                    onClick={handleGetPrice}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-14 text-lg"
                  >
                    <Calculator className="mr-2 h-5 w-5" />
                    Get Instant Price
                  </Button>
                )}
              </div>
            </>
          ) : (
            <>
              {/* Step 2: Booking Form */}
              <div className="space-y-6">
                {/* Back Button */}
                <button 
                  onClick={() => setStep("calculate")}
                  className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
                  ← Back to calculator
                </button>

                {/* Booking Summary */}
                <div className="bg-muted/50 rounded-xl p-4 border">
                  <h4 className="font-semibold text-foreground mb-3">Booking Summary</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>{actualWorkers} Worker{actualWorkers > 1 ? "s" : ""}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <UserCircle className="h-4 w-4 text-primary" />
                      <span>{workerGender === "male" ? "Male" : "Female"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{hours} Hours</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {serviceType === "with" ? (
                        <Package className="h-4 w-4 text-primary" />
                      ) : (
                        <Spray className="h-4 w-4 text-primary" />
                      )}
                      <span>{serviceType === "with" ? "With" : "Without"} Material</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-primary col-span-2">
                      <span>Total: QR {totalPrice}</span>
                    </div>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                        <User className="h-4 w-4 text-primary" />
                        Your Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                    <div>
                      <Label htmlFor="mobile" className="flex items-center gap-2 mb-2">
                        <Phone className="h-4 w-4 text-primary" />
                        Mobile Number <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="+974 XXXX XXXX"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                        className="h-12"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="location" className="flex items-center gap-2 mb-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        Location <span className="text-muted-foreground text-xs">(Optional)</span>
                      </Label>
                      <Input
                        id="location"
                        placeholder="Your area or address"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="h-12"
                      />
                    </div>
                    <div>
                      <Label htmlFor="date" className="flex items-center gap-2 mb-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        Preferred Date <span className="text-muted-foreground text-xs">(Optional)</span>
                      </Label>
                      <Input
                        id="date"
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="h-12"
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
<Button
  size="lg"
  onClick={handleWhatsAppBook}
  disabled={!name || !mobile || isSubmitting}
  className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white h-14 text-lg"
>
  <MessageCircle className="mr-2 h-5 w-5" />
  {isSubmitting ? "Saving..." : "Book via WhatsApp"}
</Button>
                  <div className="flex items-center gap-3">
                    <div className="h-px bg-border flex-1" />
                    <span className="text-sm text-muted-foreground">or call us directly</span>
                    <div className="h-px bg-border flex-1" />
                  </div>
                  <a 
                    href="tel:+97450232247"
                    className="flex items-center justify-center gap-2 w-full h-12 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-colors"
                  >
                    <Phone className="h-5 w-5" />
                    Call 5023 2247
                  </a>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                  <div className="flex flex-col items-center text-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground">Verified Staff</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground">Instant Confirm</span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <ThumbsUp className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-xs text-muted-foreground">100% Satisfaction</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-card rounded-xl p-5 border flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Trained Staff</h4>
              <p className="text-sm text-muted-foreground">Professional and verified cleaning experts</p>
            </div>
          </div>
          <div className="bg-card rounded-xl p-5 border flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Flexible Hours</h4>
              <p className="text-sm text-muted-foreground">Book any time that suits your schedule</p>
            </div>
          </div>
          <div className="bg-card rounded-xl p-5 border flex items-start gap-4">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Quality Guarantee</h4>
              <p className="text-sm text-muted-foreground">Not satisfied? We&apos;ll make it right</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
