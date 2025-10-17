"use client";

import Link from "next/link";
import { Twitter, Instagram, Facebook } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="border-t bg-background text-foreground">
      <div
        className="
          max-w-7xl mx-auto
          grid grid-cols-1 md:grid-cols-3
          gap-10 px-6 py-12
          justify-items-center
          text-center
        "
      >
        {/* Brand Section */}
        <div className="flex flex-col items-center space-y-3 max-w-xs">
          <h3 className="text-2xl md:text-3xl font-semibold">Stride</h3>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Comfort-first footwear for every step. Designed to perform. Built to
            last.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center space-y-3">
          <h4 className="text-sm sm:text-base font-semibold uppercase tracking-wide">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm md:text-base lg:text-lg">
            <li>
              <Link
                href="#featured"
                className="hover:underline transition-colors"
              >
                Featured
              </Link>
            </li>
            <li>
              <Link
                href="#categories"
                className="hover:underline transition-colors"
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                href="#newsletter"
                className="hover:underline transition-colors"
              >
                Newsletter
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="flex flex-col items-center space-y-3">
          <h4 className="text-sm sm:text-base font-semibold uppercase tracking-wide">
            Follow Us
          </h4>
          <div className="flex gap-5 justify-center">
            <Link
              aria-label="Twitter"
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 hover:text-primary transition-colors" />
            </Link>
            <Link
              aria-label="Instagram"
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 hover:text-primary transition-colors" />
            </Link>
            <Link
              aria-label="Facebook"
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="border-t py-4 text-center text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground">
        © {new Date().getFullYear()} Stride. All rights reserved.
      </div>
    </footer>
  );
}
