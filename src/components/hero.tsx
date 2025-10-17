"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[60vh] md:h-[70vh] w-full">
        <Image
          src="/images/hero-shoes.jpg"
          alt="Premium athletic sneakers — product hero"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* overlay */}
        <div className="absolute inset-0 bg-background/50 dark:bg-background/60" />
        <div className="absolute inset-0 flex items-center">
          <motion.div
            className="container mx-auto px-4"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="max-w-2xl">
              <h1 className="text-pretty text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
                Step into comfort. Stand out in style.
              </h1>
              <p className="mt-4 max-w-xl text-balance text-foreground/90 md:text-lg">
                Premium shoes for every occasion — sneakers, sports, formal, and casual. Find your perfect fit today.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <Button asChild size="lg">
                  <Link href="#featured">Shop Now</Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="#categories">Browse Categories</Link>
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
