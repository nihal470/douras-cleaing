'use client'

import { Phone, MessageCircle, Calendar } from 'lucide-react'

export function StickyBottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-card border-t shadow-[0_-4px_20px_rgba(0,0,0,0.1)] safe-area-bottom">
      <div className="grid grid-cols-3 divide-x">
        {/* Call */}
        <a
          href="tel:50232247"
          className="flex flex-col items-center justify-center py-3 gap-1 hover:bg-muted transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Phone className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground">Call</span>
        </a>

        {/* WhatsApp */}
        <a
          href="https://api.whatsapp.com/send?phone=97450232247&text=Hi%20Douras,%20I%27d%20like%20to%20book%20a%20cleaning%20service."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 gap-1 hover:bg-muted transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366]">
            <MessageCircle className="h-5 w-5 text-white" />
          </div>
          <span className="text-xs font-medium text-foreground">WhatsApp</span>
        </a>

        {/* Book */}
        <a
          href="#contact"
          className="flex flex-col items-center justify-center py-3 gap-1 hover:bg-muted transition-colors"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent">
            <Calendar className="h-5 w-5 text-accent-foreground" />
          </div>
          <span className="text-xs font-medium text-foreground">Book</span>
        </a>
      </div>
    </div>
  )
}
