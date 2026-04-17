"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200 shadow-sm">
        <div className="mx-auto flex h-16 md:h-20 max-w-7xl items-center justify-between px-3 md:px-8">
          {/* Logo - Runwal Realty */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            {/* Logo Image - Larger */}
            <div className="relative h-12 w-12 md:h-14 md:w-14">
              <Image
                src="/images/runwal-realty.jpg"
                alt="Runwal Realty Logo"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 48px, 56px"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm md:text-base font-bold leading-tight text-gray-900 group-hover:text-gray-700 transition-colors">
                Runwal Realty
              </span>
              <span className="text-[10px] md:text-xs leading-tight text-gray-500">
                Eco-Club Tracker
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 hover:text-gray-900 min-h-11 inline-flex items-center"
            >
              Home
            </Link>
            <Link
              href="/runwal-dashboard"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 min-h-11 inline-flex items-center"
            >
              Dashboard
            </Link>
            <Link
              href="/admin"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 min-h-11 inline-flex items-center"
            >
              Admin
            </Link>
            <Link
              href="/reports"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 min-h-11 inline-flex items-center"
            >
              Reports
            </Link>
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <Link href="/login?type=resident">Project Login</Link>
            </Button>
            <Button size="sm" className="bg-gray-800 hover:bg-gray-900 text-white" asChild>
              <Link href="/login?type=officer">Officer Login</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 md:hidden min-h-11 min-w-11"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Overlay Menu */}
      {menuOpen && (
        <div className="fixed inset-x-0 top-16 z-40 md:hidden">
          <div className="bg-white shadow-xl border-b border-gray-200">
            <div className="px-4 py-3">
              <nav className="flex flex-col gap-1">
                <Link
                  href="/"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors min-h-11 flex items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  href="/runwal-dashboard"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors min-h-11 flex items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors min-h-11 flex items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Admin
                </Link>
                <Link
                  href="/reports"
                  className="rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors min-h-11 flex items-center"
                  onClick={() => setMenuOpen(false)}
                >
                  Reports
                </Link>
              </nav>

              <div className="mt-3 flex flex-col gap-2">
                <Button 
                  variant="outline" 
                  className="w-full min-h-11" 
                  asChild
                >
                  <Link href="/login?type=resident" onClick={() => setMenuOpen(false)}>
                    Projects Login
                  </Link>
                </Button>
                <Button 
                  className="w-full bg-gray-800 hover:bg-gray-900 text-white min-h-11" 
                  asChild
                >
                  <Link href="/login?type=officer" onClick={() => setMenuOpen(false)}>
                    Officer Login
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          
          <div 
            className="fixed inset-0 -z-10 bg-black/30"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}
    </>
  )
}