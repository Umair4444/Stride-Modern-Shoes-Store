"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import Link from "next/link"

type Category = {
  name: string
  image: string
  alt: string
  href: string
}

export default function CategoryCard({ category }: { category: Category }) {
  const src =
    category.image && (category.image.startsWith("http") || category.image.startsWith("/"))
      ? category.image
      : "/images/shoe-placeholder.jpg"

  return (
    <Link href={category.href} aria-label={`Browse ${category.name} shoes`}>
      <Card className="group relative overflow-hidden">
        <div className="relative h-40 w-full sm:h-48">
          <Image
            src={src || "/placeholder.svg"}
            alt={category.alt || `${category.name} shoe`}
            fill
            sizes="(max-width: 640px) 100vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-background/70 px-4 py-3">
          <p className="font-medium">{category.name}</p>
        </div>
      </Card>
    </Link>
  )
}
