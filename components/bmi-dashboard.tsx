"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Target, Flame, Activity, CheckCircle } from "lucide-react"

interface BMIDashboardProps {
  onNavigate: (screen: string) => void
  userProfile: any
}

export function BMIDashboard({ onNavigate, userProfile }: BMIDashboardProps) {
  const calculateBMI = () => {
    if (!userProfile.weight || !userProfile.height) return 0
    const heightInM = Number.parseFloat(userProfile.height) / 100
    return (Number.parseFloat(userProfile.weight) / (heightInM * heightInM)).toFixed(1)
  }

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { category: "Underweight", color: "bg-blue-500" }
    if (bmi < 25) return { category: "Normal", color: "bg-green-500" }
    if (bmi < 30) return { category: "Overweight", color: "bg-yellow-500" }
    return { category: "Obese", color: "bg-red-500" }
  }

  const bmi = Number.parseFloat(calculateBMI())
  const bmiInfo = getBMICategory(bmi)
  const bmiPercentage = Math.min((bmi / 40) * 100, 100)

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Welcome back, {userProfile.name || "User"}!
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Here's your fitness overview</p>
        </div>

        {/* BMI Card */}
        <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Target className="w-6 h-6 mr-2" />
              Your BMI Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-4xl font-bold">{bmi}</div>
                <Badge variant="secondary" className="mt-2">
                  {bmiInfo.category}
                </Badge>
              </div>
              <div className="w-32 h-32 relative">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" stroke="rgba(255,255,255,0.3)" strokeWidth="8" fill="none" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    stroke="white"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={`${bmiPercentage * 2.51} 251`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-semibold">BMI</span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm opacity-90">Healthy range: 18.5 - 24.9</p>
              <Button variant="secondary" size="sm">
                Set My Goal
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Today's Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
                <Flame className="w-8 h-8 text-orange-500" />
                <div>
                  <p className="text-sm text-gray-600">Calories Eaten</p>
                  <p className="text-2xl font-bold">1,240</p>
                  <p className="text-xs text-gray-500">Goal: 2,000</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-red-50 rounded-lg">
                <Activity className="w-8 h-8 text-red-500" />
                <div>
                  <p className="text-sm text-gray-600">Calories Burned</p>
                  <p className="text-2xl font-bold">320</p>
                  <p className="text-xs text-gray-500">Goal: 500</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Workout</p>
                  <p className="text-lg font-bold flex items-center">
                    Done <CheckCircle className="w-5 h-5 ml-2 text-green-500" />
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onNavigate("diet-plan")}
            className="h-20 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
          >
            <div className="text-center">
              <div className="text-lg font-semibold">Diet Plan</div>
              <div className="text-sm opacity-90">View meals</div>
            </div>
          </Button>

          <Button
            onClick={() => onNavigate("workout-plan")}
            className="h-20 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            <div className="text-center">
              <div className="text-lg font-semibold">Workout</div>
              <div className="text-sm opacity-90">Start training</div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  )
}
