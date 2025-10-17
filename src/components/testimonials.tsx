"use client"

import { motion } from "framer-motion"
import TestimonialCard from "./testimonial-card"
import { testimonials } from "@/lib/data"

export default function Testimonials() {
  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-2xl font-semibold md:text-3xl">What our customers say</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} t={t} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
