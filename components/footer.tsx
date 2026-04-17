"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Leaf } from "lucide-react"

export function Footer() {
  const [imageError, setImageError] = useState(false)

  return (
    <footer className="w-full border-t border-white/20" style={{ backgroundColor: '#ad8c52' }}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-y-6 gap-x-6 lg:gap-8">
          
          {/* Left Column - Logo + Description */}
          <div className="lg:col-span-5 space-y-3 flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="relative h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0">
                {!imageError ? (
                  <Image
                    src="/images/runwal-realty.jpg"
                    alt="Runwal Realty Logo"
                    fill
                    className="object-contain"
                    onError={() => setImageError(true)}
                    loading="lazy"
                    sizes="(max-width: 640px) 48px, 56px"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-amber-400/10 rounded-lg">
                    <span className="text-xl font-bold text-amber-200">RR</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col">
                <h2 className="text-base sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                  Runwal Realty
                </h2>
                <span className="text-xs sm:text-sm text-amber-200 font-medium tracking-wide uppercase">
                  Eco Club Tracker
                </span>
              </div>
            </div>

            <p className="text-sm text-white/80 leading-relaxed max-w-md">
              Runwal Realty is committed to sustainable development and eco-friendly living.
              Our Eco-Club Tracker platform promotes environmental awareness, green initiatives,
              and sustainable practices across all our residential communities.
            </p>
          </div>

          {/* Middle Column - Registered Office */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <h3 className="text-amber-200 font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em]">
              Registered Office
            </h3>

            <div className="space-y-1.5 mt-2">
              {/* Location */}
              <div className="flex items-start justify-center sm:justify-start gap-2">
                <MapPin className="h-4 w-4 text-amber-200 flex-shrink-0 mt-0.5" />
                <address className="not-italic text-sm text-white/80 leading-relaxed">
                  Runwal & Omkar Esquare, 5th floor,<br />
                  off Eastern Express Highway,<br />
                  Opposite Sion Chunabhatti Signal,<br />
                  Sion (East), Mumbai - 400 022,<br />
                  Maharashtra, India
                </address>
              </div>

              {/* Phone */}
              <a
                href="tel:+912261133000"
                className="flex items-center justify-center sm:justify-start gap-2 group"
              >
                <Phone className="h-4 w-4 text-amber-200 flex-shrink-0" />
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                  022 - 61133000
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:sustainability@runwalrealty.com"
                className="flex items-center justify-center sm:justify-start gap-2 group"
              >
                <Mail className="h-4 w-4 text-amber-200 flex-shrink-0" />
                <span className="text-sm text-white/80 group-hover:text-white transition-colors break-all">
                  sustainability@runwalrealty.com
                </span>
              </a>
            </div>
          </div>

          {/* Right Column - Platform */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <h3 className="text-amber-200 font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em]">
              Platform
            </h3>

            <div className="">
              <nav aria-label="Footer navigation">
                <ul className="flex flex-col">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Dashboard", href: "/runwal-dashboard" },
                    { label: "Admin", href: "/admin" },
                    { label: "Reports", href: "/reports" },
                    { label: "Login", href: "/login" },
                  ].map(({ label, href }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="flex text-sm text-white/80 hover:text-white transition-colors items-center justify-center sm:justify-start"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Stacked vertically */}
        <div className="mt-6 pt-4 border-t border-white/20">
          <div className="flex flex-col items-center justify-center gap-1">
            <p className="text-[10px] sm:text-xs text-white/60 text-center">
              © {new Date().getFullYear()} Runwal Realty. All rights reserved.
            </p>

            <div className="flex items-center justify-center gap-2">
              <Leaf className="h-3.5 w-3.5 text-green-300 flex-shrink-0" />
              <p className="text-[10px] sm:text-xs text-white/60 text-center italic">
                Runwal Realty - Eco Club Initiative | Building greener communities for future generations
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}