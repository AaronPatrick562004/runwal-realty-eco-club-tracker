"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  CalendarCheck,
  Star,
  Building2,
  User,
  MapPin,
  Trophy,
  Leaf,
} from "lucide-react"

export interface EcoClub {
  id: number
  name: string
  location: string
  coordinator: string
  phone: string
  email: string
  volunteers: number
  activitiesCompleted: number
  rating: number
}

export const ecoClubs: EcoClub[] = [
  {
    id: 1,
    name: "Runwal Lands End Eco-Club",
    location: "Kolshet, Thane West",
    coordinator: "Ankita Lokhande",
    phone: "+91 98765 43210",
    email: "ankita.lokhande@runwalrealty.com",
    volunteers: 245,
    activitiesCompleted: 8,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Runwal Timeless Eco-Club",
    location: "Mulund West, Mumbai",
    coordinator: "Priya Sharma",
    phone: "+91 98765 43211",
    email: "priya.sharma@runwalrealty.com",
    volunteers: 128,
    activitiesCompleted: 35,
    rating: 4.7,
  },
  {
    id: 3,
    name: "Runwal Sanctuary Eco-Club",
    location: "Kanjurmarg East, Mumbai",
    coordinator: "Amit Patel",
    phone: "+91 98765 43212",
    email: "amit.patel@runwalrealty.com",
    volunteers: 96,
    activitiesCompleted: 38,
    rating: 4.9,
  },
]

export default function EcoClubDashboardPage() {
  const ecoClub = ecoClubs[0]
  const monthlyTarget = 1
  const monthsElapsed = 6
  const completionRate = Math.round((ecoClub.activitiesCompleted / (monthlyTarget * monthsElapsed)) * 100)

  // Get first name from full name
  const firstName = ecoClub.coordinator.split(" ")[0]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto px-4 py-4 sm:px-6 md:px-8 lg:max-w-4xl">
        {/* Welcome Banner */}
        <div className="mb-4 sm:mb-6 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 p-4 sm:p-6 text-white">
          <h1 className="text-lg sm:text-2xl font-bold">Welcome, {firstName}! 👋</h1>
          <p className="mt-1 text-xs sm:text-sm text-gray-300">Track your community's eco-club activities and impact</p>
        </div>

        {/* Eco-Club Info Card */}
        <Card className="mb-4 sm:mb-6">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 sm:p-3 rounded-xl bg-gray-100">
                  <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-xl font-semibold text-gray-900">{ecoClub.name}</h2>
                  <div className="flex items-center gap-1 sm:gap-2 mt-0.5 sm:mt-1">
                    <MapPin className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-gray-500" />
                    <span className="text-xs sm:text-sm text-gray-600">{ecoClub.location}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg sm:text-2xl font-bold text-gray-900">{ecoClub.rating}</span>
                  <span className="text-xs sm:text-sm text-gray-500">/5.0</span>
                </div>
                <Badge className="bg-green-100 text-green-700 text-xs sm:text-sm">
                  <Leaf className="h-3 w-3 inline mr-1" />
                  Active Eco-Club
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100">
                  <Users className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-700" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-500">Active Volunteers</p>
                  <p className="text-base sm:text-xl font-bold text-gray-900">{ecoClub.volunteers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100">
                  <CalendarCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-700" />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-gray-500">Activities Completed</p>
                  <p className="text-base sm:text-xl font-bold text-gray-900">{ecoClub.activitiesCompleted}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Section */}
        <Card className="mb-4 sm:mb-6">
          <CardHeader className="pb-2 p-4 sm:p-6">
            <CardTitle className="text-sm sm:text-lg flex items-center gap-2">
              <Trophy className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
              Monthly Compliance
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
            <div className="flex items-center justify-between text-xs sm:text-sm mb-2">
              <span className="text-gray-600">
                {ecoClub.activitiesCompleted} of {monthlyTarget * monthsElapsed} activities completed
              </span>
              <span className="font-semibold text-green-700">{completionRate}%</span>
            </div>
            <Progress value={completionRate} className="h-1.5 sm:h-2 bg-gray-100" />
            <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-gray-500">
              ✓ Minimum 1 activity per month recommended as per Runwal's sustainability guidelines
            </p>
          </CardContent>
        </Card>

        {/* Coordinator Info */}
        <Card>
          <CardHeader className="pb-2 p-4 sm:p-6">
            <CardTitle className="text-sm sm:text-lg flex items-center gap-2">
              <User className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" />
              Eco-Club Coordinator
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 sm:p-6 sm:pt-0">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gray-100 flex items-center justify-center">
                <User className="h-5 w-5 sm:h-6 sm:w-6 text-gray-700" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-semibold text-gray-900">{ecoClub.coordinator}</p>
                <p className="text-xs sm:text-sm text-gray-500">Eco-Club Coordinator</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}