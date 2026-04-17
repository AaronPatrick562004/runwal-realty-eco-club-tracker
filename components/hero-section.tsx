"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Leaf, Users, CalendarDays, Award, Building2 } from "lucide-react"

export function HeroSection() {
  const whiteButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#f3f4f6',
    color: '#1a1a1a',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    minHeight: '44px',
  }

  const darkButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#1f2937',
    color: 'white',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    minHeight: '44px',
  }

  // Eco-Club Stats for Runwal Realty
  const stats = {
    totalProjects: 142,
    activeEcoClubs: 128,
    activitiesThisMonth: 86,
    volunteersEngaged: 28450,
    monthlyGrowth: 28
  }

  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-eco.jpg"
          alt="Runwal Realty eco-club activities"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 w-full mx-auto max-w-7xl px-4 py-12 sm:py-16 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm text-white">
            <Leaf className="h-4 w-4" />
            <span>Runwal Realty | Sustainable Living Initiative</span>
          </div>

          {/* Title */}
          <h1 className="text-balance font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl xl:text-6xl">
            Runwal Realty
            <span className="block text-white/90">Eco-Club Tracker</span>
          </h1>

          {/* Description */}
          <p className="mt-4 text-pretty text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl max-w-2xl">
            A comprehensive digital platform for Runwal Realty to monitor, track, and celebrate 
            Eco-Club activities across all residential communities. Promoting sustainable living 
            and environmental consciousness.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/runwal-dashboard"
              style={darkButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#374151'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#1f2937'
              }}
            >
              Eco-Club Dashboard
              <ArrowRight style={{ height: '1rem', width: '1rem' }} />
            </Link>
            <Link
              href="/admin"
              style={whiteButtonStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#e5e7eb'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6'
              }}
            >
              Admin Monitor
            </Link>
          </div>

          {/* Eco-Club Stats Cards */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Building2 className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">
                {stats.totalProjects}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Projects Registered</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Award className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">
                {stats.activeEcoClubs}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Active Eco-Clubs</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <CalendarDays className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">
                {stats.activitiesThisMonth}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Activities This Month</p>
            </div>
            <div className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 p-3 sm:p-4 transition-all hover:bg-white/20">
              <Users className="mb-2 h-4 w-4 sm:h-5 sm:w-5 text-white/90" />
              <p className="font-mono text-base sm:text-xl md:text-2xl font-bold text-white">
                {stats.volunteersEngaged.toLocaleString()}
              </p>
              <p className="mt-1 text-[10px] sm:text-xs text-white/80">Volunteers Engaged</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}