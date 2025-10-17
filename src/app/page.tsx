import Hero from "@/components/hero";
import FeaturedProducts from "@/components/featured-products";
import Categories from "@/components/categories";
import Testimonials from "@/components/testimonials";
import NewsletterForm from "@/components/newsletter-form";
import SiteFooter from "@/components/site-footer";
import Image from "next/image";

export default function Page() {
  return (
    <main className="flex flex-col">
      <section
        id="hero"
        className="relative scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32"
      >
        <Image
          src="/images/hero-shoes.jpg"
          alt="Premium sneakers on gradient backdrop"
          fill
          priority
          className="pointer-events-none -z-10 select-none object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/0 to-background/40" />
        <Hero />
      </section>

      <section
        id="featured"
        aria-label="Featured Products"
        className="scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32"
      >
        <FeaturedProducts />
      </section>

      <section
        id="categories"
        aria-label="Shop by Categories"
        className="scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32"
      >
        <Categories />
      </section>

      <section
        id="testimonials"
        aria-label="Customer Testimonials"
        className="scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32"
      >
        <Testimonials />
      </section>

      <section
        id="newsletter"
        aria-label="Newsletter"
        className="scroll-mt-24 md:scroll-mt-28 lg:scroll-mt-32"
      >
        <NewsletterForm />
      </section>

      <SiteFooter />
    </main>
  );
}
