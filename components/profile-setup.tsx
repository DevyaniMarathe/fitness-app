"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Home, Dumbbell, Users } from "lucide-react"

interface ProfileSetupProps {
  onNavigate: (screen: string) => void
  userProfile: any
  setUserProfile: (profile: any) => void
}

export function ProfileSetup({ onNavigate, userProfile, setUserProfile }: ProfileSetupProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    weight: "",
    height: "",
    goal: "",
    focusAreas: [],
    workoutPreference: "",
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const goals = [
    { id: "lose-weight", label: "Lose Weight", icon: "🎯" },
    { id: "build-muscle", label: "Build Muscle", icon: "💪" },
    { id: "stay-fit", label: "Stay Fit", icon: "🏃" },
  ]

  const focusAreas = ["Abs", "Arms", "Chest", "Back", "Legs", "Full Body"]

  const workoutPreferences = [
    { id: "home", label: "Home Workout", icon: Home },
    { id: "gym", label: "Gym Workout", icon: Dumbbell },
    { id: "both", label: "Both", icon: Users },
  ]

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      setUserProfile({ ...formData, isLoggedIn: true })
      onNavigate("dashboard")
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleFocusArea = (area: string) => {
    const updatedAreas = formData.focusAreas.includes(area)
      ? formData.focusAreas.filter((a) => a !== area)
      : [...formData.focusAreas, area]
    setFormData({ ...formData, focusAreas: updatedAreas })
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="25"
                />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  placeholder="70"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height}
                  onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  placeholder="175"
                />
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">What's your fitness goal?</h3>
            <div className="grid gap-3">
              {goals.map((goal) => (
                <Card
                  key={goal.id}
                  className={`cursor-pointer transition-colors ${
                    formData.goal === goal.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                  }`}
                  onClick={() => setFormData({ ...formData, goal: goal.id })}
                >
                  <CardContent className="flex items-center p-4">
                    <span className="text-2xl mr-3">{goal.icon}</span>
                    <span className="font-medium">{goal.label}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Focus Areas</h3>
            <p className="text-sm text-gray-600">Select the areas you want to focus on</p>
            <div className="flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <Badge
                  key={area}
                  variant={formData.focusAreas.includes(area) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => toggleFocusArea(area)}
                >
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Workout Preference</h3>
            <div className="grid gap-3">
              {workoutPreferences.map((pref) => {
                const Icon = pref.icon
                return (
                  <Card
                    key={pref.id}
                    className={`cursor-pointer transition-colors ${
                      formData.workoutPreference === pref.id ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                    }`}
                    onClick={() => setFormData({ ...formData, workoutPreference: pref.id })}
                  >
                    <CardContent className="flex items-center p-4">
                      <Icon className="w-6 h-6 mr-3 text-blue-500" />
                      <span className="font-medium">{pref.label}</span>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Profile Setup</CardTitle>
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>
                Step {currentStep} of {totalSteps}
              </span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="w-full" />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {renderStep()}

          <div className="flex justify-between">
            <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
              Back
            </Button>
            <Button onClick={handleNext}>{currentStep === totalSteps ? "Complete" : "Next"}</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
