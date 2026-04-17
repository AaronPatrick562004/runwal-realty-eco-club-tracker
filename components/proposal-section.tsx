"use client"

import Link from "next/link"
import { 
  CheckCircle, 
  TrendingUp, 
  Leaf, 
  Users, 
  CalendarDays,
  Home,
  Award,
  Recycle,
  Droplets,
  Trees,
  ArrowRight
} from "lucide-react"

export function ProposalSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Runwal Realty
            <span className="block text-gray-700 mt-2">Eco-Club Tracking Framework</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            A unified digital system to track Eco-Club activities across all residential communities under Runwal Realty
          </p>
        </div>

        {/* Key Stats */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {[
            { value: "45+", label: "Residential Communities", icon: Home },
            { value: "35+", label: "Active Eco-Clubs", icon: Leaf },
            { value: "22+", label: "Sustainability Initiatives", icon: Recycle },
            { value: "50K+", label: "Residents Engaged", icon: Users },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <stat.icon className="h-6 w-6 text-gray-600 mx-auto mb-2" />
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Platform Preview - Built for Every Stakeholder */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-gray-600">
              Platform Preview
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
              Built for Every Stakeholder
            </h3>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              From Eco-Club coordinators logging activities to corporate leadership analyzing trends,
              the platform serves every level of the residential community hierarchy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                className="group flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-6 transition-all hover:border-gray-400 hover:shadow-md"
              >
                <h4 className="text-lg font-semibold text-gray-900">{role.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{role.desc}</p>
                <div className="flex items-center gap-1 text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Eco-Club Objectives */}
        <div className="mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-8">
            Eco-Club Objectives
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[
              "Develop environmental awareness among residents",
              "Promote sustainable habits and responsible behavior",
              "Encourage participation in conservation activities",
              "Connect residents with nature and local environment",
              "Support Runwal's sustainability goals",
              "Create eco-friendly residential communities",
            ].map((objective, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Leaf className="h-5 w-5 text-gray-600 shrink-0" />
                <span className="text-sm sm:text-base text-gray-700">{objective}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Eco-Club Activities */}
        <div className="mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-4">
            Recommended Activities to Track
          </h3>
          <p className="text-center text-gray-600 mb-8">
            Each residential community is encouraged to conduct at least 1 activity per month
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {[
              { icon: Trees, label: "Tree Plantation" },
              { icon: Recycle, label: "Waste Segregation" },
              { icon: Droplets, label: "Water Conservation" },
              { icon: Leaf, label: "Plastic-Free Drive" },
              { icon: Users, label: "Cleanliness Drive" },
            ].map((activity) => (
              <div key={activity.label} className="text-center p-3 sm:p-4 border border-gray-200 rounded-lg hover:border-gray-400 transition-colors">
                <activity.icon className="h-6 w-6 sm:h-8 sm:w-8 text-gray-600 mx-auto mb-2" />
                <p className="text-xs sm:text-sm font-medium text-gray-700">{activity.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tracking System */}
        <div className="mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-8">
            Proposed Tracking System
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                title: "Digital Activity Logging",
                desc: "Log each activity with date, description, participation count, and photo evidence",
              },
              {
                title: "Real-Time Analytics",
                desc: "View dashboards showing activity completion rates, participation trends, and comparisons",
              },
              {
                title: "Hierarchical Monitoring",
                desc: "Community Managers, Zonal Heads, and Directors have tailored dashboards",
              },
              {
                title: "Recognition & Ranking",
                desc: "Automatic scoring and ranking based on activity frequency and participation",
              },
            ].map((item) => (
              <div key={item.title} className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Plan */}
        <div className="mt-16">
          <h3 className="text-xl sm:text-2xl font-bold text-center text-gray-900 mb-8">
            Implementation Plan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                step: "Step 1",
                title: "Eco-Club Formation",
                desc: "Register societies, appoint Eco-Club coordinators, register volunteers",
              },
              {
                step: "Step 2",
                title: "Activity Logging",
                desc: "Monthly logging of activities with documentation and participation tracking",
              },
              {
                step: "Step 3",
                title: "Monitoring & Reporting",
                desc: "Regional dashboards for monitoring performance and generating reports",
              },
              {
                step: "Step 4",
                title: "Recognition & Scaling",
                desc: "Identify top performers, awards, and scale successful initiatives",
              },
            ].map((item) => (
              <div key={item.title} className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="text-sm font-semibold text-gray-600 mb-2">{item.step}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Join Section */}
        <div className="mt-16 text-center bg-gray-800 rounded-2xl p-8 sm:p-12 text-white">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4">
            Join the Runwal Realty Eco-Club Movement
          </h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Be part of a growing community of environmentally conscious residents making a difference in their neighborhoods.
            Together, we can create sustainable communities for future generations.
          </p>
          <Link
            href="/runwal-dashboard"
            className="inline-flex items-center gap-2 bg-white text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors min-h-11"
          >
            Get Started Today
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}