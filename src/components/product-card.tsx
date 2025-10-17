"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type Product = {
  id: string
  name: string
  price: number
  image: string
  alt: string
}

export default function ProductCard({ product, className }: { product: Product; className?: string }) {
  const src =
    product.image && (product.image.startsWith("http") || product.image.startsWith("/"))
      ? product.image
      : "/images/shoe-placeholder.jpg"

  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 250, damping: 20 }}>
      <Card className={cn("overflow-hidden", className)}>
        <div className="relative h-56 w-full md:h-64">
          <Image
            src={src || "/placeholder.svg"}
            alt={product.alt || "Shoe product image"}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-300 will-change-transform hover:scale-[1.04]"
          />
        </div>
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">{product.name}</h3>
            <p className="font-semibold">${product.price.toFixed(2)}</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full">Add to Cart</Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
