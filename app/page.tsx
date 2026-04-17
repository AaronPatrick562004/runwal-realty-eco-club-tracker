"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/hero-section"
import { ProposalSection } from "@/components/proposal-section"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Download, FileText } from "lucide-react"

export default function HomePage() {
  const whiteButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.75rem 1.5rem',
    backgroundColor: 'white',
    color: '#1f2937',
    fontWeight: 500,
    borderRadius: '9999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    cursor: 'pointer',
    minHeight: '44px',
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ProposalSection />

        {/* Platform Preview Section - Eco-Club Focus */}
        <section className="border-t border-gray-200 bg-gray-50 py-16 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">
                  Platform Preview
                </p>
                <h2 className="mt-2 text-balance font-mono text-3xl font-bold text-gray-900">
                  Built for Every Stakeholder
                </h2>
                <p className="mt-4 leading-relaxed text-gray-600">
                  From Eco-Club coordinators logging activities to corporate leadership analyzing trends,
                  the platform serves every level of the residential community hierarchy.
                </p>

                <div className="mt-8 flex flex-col gap-4">
                  {[
                    {
                      title: "Eco-Club Coordinators",
                      desc: "Log activities, upload photos, manage resident volunteers, and track monthly compliance.",
                      href: "/runwal-dashboard",
                    },
                    {
                      title: "Zonal & Regional Managers",
                      desc: "Monitor Eco-Club implementation, view regional analytics, and identify underperforming communities.",
                      href: "/admin",
                    },
                    {
                      title: "Corporate Leadership",
                      desc: "Access cross-community analytics, generate reports, and recognize best-performing Eco-Clubs.",
                      href: "/reports",
                    },
                  ].map((role) => (
                    <Link
                      key={role.title}
                      href={role.href}
                      className="group flex items-start gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-gray-400"
                    >
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">{role.title}</h4>
                        <p className="mt-1 text-sm text-gray-600">{role.desc}</p>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-gray-700" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-gray-200 shadow-lg">
                <Image
                  src="/images/eco-activities.jpg"
                  alt="Residents participating in Eco-Club activities"
                  width={640}
                  height={420}
                  className="w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Eco-Club Focus */}
        <section className="bg-gray-800 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
            <h2 className="text-balance font-mono text-3xl font-bold text-white lg:text-4xl">
              Ready to Transform Your Community?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-gray-300">
              Join Runwal Realty's initiative to create sustainable, eco-friendly residential communities.
              Track activities, engage residents, and make a real impact on the environment.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/runwal-dashboard"
                style={whiteButtonStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white'
                }}
              >
                <FileText style={{ height: '1rem', width: '1rem' }} />
                View Eco-Club Dashboard
              </Link>
              <a
                href="/downloads/implementation-guide.pdf"
                download="Runwal-Eco-Club-Implementation-Guide.pdf"
                style={whiteButtonStyle}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f3f4f6'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'white'
                }}
              >
                <Download style={{ height: '1rem', width: '1rem' }} />
                Download Implementation Guide
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}