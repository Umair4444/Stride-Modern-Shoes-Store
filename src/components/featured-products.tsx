"use client"

import { motion } from "framer-motion"
import ProductCard from "./product-card"
import { products } from "@/lib/data"

export default function FeaturedProducts() {
  const featured = products.slice(0, 6)
  return (
    <section id="featured" className="container mx-auto px-4 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">Featured Products</h2>
            <p className="mt-2 text-muted-foreground">Hand-picked favorites our customers love.</p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
