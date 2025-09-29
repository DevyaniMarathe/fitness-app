"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Coffee, Utensils, Dumbbell, Droplets } from "lucide-react"

interface RemindersSettingsProps {
  onNavigate: (screen: string) => void
}

export function RemindersSettings({ onNavigate }: RemindersSettingsProps) {
  const [reminders, setReminders] = useState({
    breakfast: { enabled: true, time: "08:00" },
    lunch: { enabled: true, time: "13:00" },
    dinner: { enabled: true, time: "19:00" },
    workout: { enabled: true, time: "18:00" },
    water: { enabled: true, interval: "2 hours" },
  })

  const updateReminder = (type: string, field: string, value: any) => {
    setReminders((prev) => ({
      ...prev,
      [type]: {
        ...prev[type as keyof typeof prev],
        [field]: value,
      },
    }))
  }

  const motivationalQuotes = [
    "Your only limit is your mind!",
    "Push yourself because no one else will do it for you.",
    "Great things never come from comfort zones.",
    "Don't stop when you're tired. Stop when you're done.",
  ]

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Reminders & Notifications</h1>
          <p className="text-gray-600 dark:text-gray-300">Manage your fitness reminders</p>
        </div>

        <div className="space-y-6">
          {/* Meal Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Utensils className="w-6 h-6 mr-2" />
                Meal Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {["breakfast", "lunch", "dinner"].map((meal) => (
                <div key={meal} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Coffee className="w-5 h-5 text-orange-500" />
                    <div>
                      <Label className="capitalize font-medium">{meal}</Label>
                      <p className="text-sm text-gray-600">Daily reminder</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Select
                      value={reminders[meal as keyof typeof reminders].time}
                      onValueChange={(value) => updateReminder(meal, "time", value)}
                    >
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={`${i.toString().padStart(2, "0")}:00`}>
                            {`${i.toString().padStart(2, "0")}:00`}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Switch
                      checked={reminders[meal as keyof typeof reminders].enabled}
                      onCheckedChange={(checked) => updateReminder(meal, "enabled", checked)}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Workout Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Dumbbell className="w-6 h-6 mr-2" />
                Workout Reminders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Dumbbell className="w-5 h-5 text-blue-500" />
                  <div>
                    <Label className="font-medium">Daily Workout</Label>
                    <p className="text-sm text-gray-600">Time to exercise</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Select
                    value={reminders.workout.time}
                    onValueChange={(value) => updateReminder("workout", "time", value)}
                  >
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 24 }, (_, i) => (
                        <SelectItem key={i} value={`${i.toString().padStart(2, "0")}:00`}>
                          {`${i.toString().padStart(2, "0")}:00`}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Switch
                    checked={reminders.workout.enabled}
                    onCheckedChange={(checked) => updateReminder("workout", "enabled", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Water Intake Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Droplets className="w-6 h-6 mr-2" />
                Water Intake
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Droplets className="w-5 h-5 text-cyan-500" />
                  <div>
                    <Label className="font-medium">Hydration Reminder</Label>
                    <p className="text-sm text-gray-600">Stay hydrated</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Select
                    value={reminders.water.interval}
                    onValueChange={(value) => updateReminder("water", "interval", value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1 hour">1 hour</SelectItem>
                      <SelectItem value="2 hours">2 hours</SelectItem>
                      <SelectItem value="3 hours">3 hours</SelectItem>
                    </SelectContent>
                  </Select>
                  <Switch
                    checked={reminders.water.enabled}
                    onCheckedChange={(checked) => updateReminder("water", "enabled", checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Motivational Quotes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Bell className="w-6 h-6 mr-2" />
                Motivational Quotes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <p className="text-sm text-gray-600 mb-4">Preview of daily motivational quotes:</p>
                {motivationalQuotes.slice(0, 2).map((quote, index) => (
                  <div
                    key={index}
                    className="p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border-l-4 border-blue-500"
                  >
                    <p className="text-sm font-medium italic">"{quote}"</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Button className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600">
            Save Reminder Settings
          </Button>
        </div>
      </div>
    </div>
  )
}
