"use client"

import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

type Testimonial = {
  id: string
  name: string
  avatar: string
  quote: string
  rating: number
  alt: string
}

export default function TestimonialCard({ t }: { t: Testimonial }) {
  const stars = Array.from({ length: 5 }).map((_, i) => (
    <Star key={i} className={i < t.rating ? "text-primary" : "text-muted-foreground"} size={18} aria-hidden="true" />
  ))

  return (
    <Card className="h-full">
      <CardContent className="flex gap-4 p-6">
        <div className="relative h-12 w-12 overflow-hidden rounded-full">
          <Image src={t.avatar || "/placeholder.svg"} alt={t.alt} fill sizes="48px" className="object-cover" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-medium">{t.name}</p>
            <div className="flex items-center" aria-label={`Rating: ${t.rating} out of 5 stars`}>
              {stars}
            </div>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">“{t.quote}”</p>
        </div>
      </CardContent>
    </Card>
  )
}
