"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  Award,
  Star,
  Download,
  FileText,
  Leaf,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// Define the eco-club data directly in this file
const ecoClubs = [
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

export default function ReportsPage() {
  const totalActivities = ecoClubs.reduce((sum, club) => sum + club.activitiesCompleted, 0)
  const totalVolunteers = ecoClubs.reduce((sum, club) => sum + club.volunteers, 0)
  const avgRating = (ecoClubs.reduce((sum, club) => sum + club.rating, 0) / ecoClubs.length).toFixed(1)
  const bestEcoClub = ecoClubs.reduce((best, club) => club.rating > best.rating ? club : best, ecoClubs[0])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
            <p className="text-sm text-gray-600">Eco-club performance insights and sustainability metrics</p>
          </div>
          <Button className="bg-gray-800 hover:bg-gray-900 text-white min-h-11">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Total Activities</p>
                  <p className="text-2xl font-bold text-gray-900">{totalActivities}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Active Volunteers</p>
                  <p className="text-2xl font-bold text-gray-900">{totalVolunteers.toLocaleString()}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{avgRating}⭐</p>
                </div>
                <Award className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Active Eco-Clubs</p>
                  <p className="text-2xl font-bold text-gray-900">{ecoClubs.length}</p>
                </div>
                <Star className="h-8 w-8 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              Best Performing Eco-Club
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900">{bestEcoClub.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{bestEcoClub.location}</p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-green-100 text-green-800">
                  Rating: {bestEcoClub.rating}⭐
                </Badge>
                <Badge className="bg-green-100 text-green-800">
                  {bestEcoClub.activitiesCompleted} Activities
                </Badge>
                <Badge className="bg-green-100 text-green-800">
                  {bestEcoClub.volunteers.toLocaleString()} Volunteers
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-700" />
              Eco-Club Performance Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="text-left p-3 font-semibold text-gray-900">Eco-Club</th>
                    <th className="text-left p-3 font-semibold text-gray-900">Location</th>
                    <th className="text-left p-3 font-semibold text-gray-900">Coordinator</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Activities</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Volunteers</th>
                    <th className="text-center p-3 font-semibold text-gray-900">Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {ecoClubs.map((club) => (
                    <tr key={club.id} className="border-b hover:bg-gray-50">
                      <td className="p-3 font-medium text-gray-900">{club.name}</td>
                      <td className="p-3 text-gray-600">{club.location}</td>
                      <td className="p-3 text-gray-600">{club.coordinator}</td>
                      <td className="p-3 text-center text-gray-600">{club.activitiesCompleted}</td>
                      <td className="p-3 text-center text-gray-600">{club.volunteers.toLocaleString()}</td>
                      <td className="p-3 text-center">
                        <Badge className="bg-gray-100 text-gray-700">{club.rating}⭐</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}