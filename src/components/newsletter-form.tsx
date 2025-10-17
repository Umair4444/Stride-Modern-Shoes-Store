"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { motion } from "framer-motion"
import { useState } from "react"

const schema = z.object({
  email: z.string().email("Please enter a valid email."),
})

type FormValues = z.infer<typeof schema>

export default function NewsletterForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const [submitted, setSubmitted] = useState(false)

  const onSubmit = async (values: FormValues) => {
    // Simulate submit
    console.log("[v0] Newsletter signup:", values)
    await new Promise((r) => setTimeout(r, 600))
    setSubmitted(true)
    reset()
  }

  return (
    <section className="container mx-auto px-4 py-12 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-2xl rounded-xl bg-accent p-6"
      >
        <h2 className="text-2xl font-semibold md:text-3xl">Stay in the loop</h2>
        <p className="mt-2 text-foreground/95">
          Get exclusive offers, early access to drops, and style tips straight to your inbox.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="placeholder:text-foreground/80"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
          <Button type="submit" disabled={isSubmitting} className="shrink-0">
            {isSubmitting ? "Submitting..." : "Subscribe"}
          </Button>
        </form>

        {submitted && (
          <p className="mt-3 text-sm text-foreground">Thanks for subscribing! Please check your inbox to confirm.</p>
        )}
      </motion.div>
    </section>
  )
}
