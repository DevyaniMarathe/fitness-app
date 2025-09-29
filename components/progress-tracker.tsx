"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Flame, Droplets, CheckCircle } from "lucide-react"

interface ProgressTrackerProps {
  onNavigate: (screen: string) => void
}

export function ProgressTracker({ onNavigate }: ProgressTrackerProps) {
  const weightData = [
    { week: "Week 1", weight: 75 },
    { week: "Week 2", weight: 74.5 },
    { week: "Week 3", weight: 74.2 },
    { week: "Week 4", weight: 73.8 },
  ]

  const caloriesData = [
    { day: "Mon", consumed: 1800, burned: 400 },
    { day: "Tue", consumed: 2000, burned: 350 },
    { day: "Wed", consumed: 1900, burned: 500 },
    { day: "Thu", consumed: 2100, burned: 300 },
    { day: "Fri", consumed: 1850, burned: 450 },
    { day: "Sat", consumed: 2200, burned: 600 },
    { day: "Sun", consumed: 1950, burned: 400 },
  ]

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Progress Tracker</h1>
          <p className="text-gray-600 dark:text-gray-300">Monitor your fitness journey</p>
        </div>

        <Tabs defaultValue="weight" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="weight">Weight</TabsTrigger>
            <TabsTrigger value="calories">Calories</TabsTrigger>
            <TabsTrigger value="workouts">Workouts</TabsTrigger>
          </TabsList>

          <TabsContent value="weight" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2" />
                  Weight Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Current Weight</span>
                    <span className="text-2xl font-bold">73.8 kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Goal Weight</span>
                    <span className="text-lg font-semibold">70 kg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Progress</span>
                    <Badge className="bg-green-100 text-green-800">-1.2 kg</Badge>
                  </div>

                  {/* Simple weight chart */}
                  <div className="mt-6">
                    <div className="flex justify-between items-end h-32 bg-gray-50 rounded-lg p-4">
                      {weightData.map((data, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div
                            className="bg-blue-500 rounded-t w-8 mb-2"
                            style={{ height: `${(data.weight / 75) * 80}px` }}
                          ></div>
                          <span className="text-xs text-gray-600">{data.week}</span>
                          <span className="text-xs font-semibold">{data.weight}kg</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calories" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Flame className="w-6 h-6 mr-2" />
                  Calories This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {caloriesData.map((data, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{data.day}</span>
                      <div className="flex space-x-4">
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Consumed</div>
                          <div className="font-semibold text-orange-600">{data.consumed}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Burned</div>
                          <div className="font-semibold text-red-600">{data.burned}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-gray-600">Net</div>
                          <div className="font-semibold">{data.consumed - data.burned}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="workouts" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <CheckCircle className="w-6 h-6 mr-2" />
                  Workout Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-green-600 mb-2">7</div>
                  <div className="text-gray-600">Days in a row!</div>
                </div>

                {/* Calendar view */}
                <div className="grid grid-cols-7 gap-2 mb-6">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
                    <div key={index} className="text-center text-sm font-medium text-gray-600 p-2">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 7 }, (_, index) => (
                    <div
                      key={index}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                        index < 7 ? "bg-green-500 text-white" : "bg-gray-200"
                      }`}
                    >
                      {index + 1}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Today's Summary */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Today's Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Meals Completed</p>
                  <p className="text-xl font-bold">3/4</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                <CheckCircle className="w-8 h-8 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Workout Done</p>
                  <p className="text-xl font-bold">Yes ✓</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-4 bg-cyan-50 rounded-lg">
                <Droplets className="w-8 h-8 text-cyan-500" />
                <div>
                  <p className="text-sm text-gray-600">Water Intake</p>
                  <p className="text-xl font-bold">6/8 glasses</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
