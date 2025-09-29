"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Target, TrendingUp, BarChart3 } from "lucide-react"

interface OnboardingScreenProps {
  onNavigate: (screen: string) => void
}

export function OnboardingScreen({ onNavigate }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      icon: <Target className="w-16 h-16 text-blue-500" />,
      title: "Calculate BMI and Set Goals",
      description: "Get personalized fitness goals based on your body metrics and aspirations",
    },
    {
      icon: <TrendingUp className="w-16 h-16 text-green-500" />,
      title: "Custom Workout & Diet Plan",
      description: "Receive tailored workout routines and meal plans designed just for you",
    },
    {
      icon: <BarChart3 className="w-16 h-16 text-orange-500" />,
      title: "Track Progress Daily",
      description: "Monitor your journey with detailed insights and progress tracking",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-600 via-purple-600 to-green-600">
      <div className="w-full max-w-md mx-auto text-center text-white mb-8">
        <h1 className="text-4xl font-bold mb-4">FitTracker</h1>
        <p className="text-xl opacity-90">Your Personalized Fitness Journey Starts Here</p>
      </div>

      <Card className="w-full max-w-md mx-auto bg-white/10 backdrop-blur-lg border-white/20">
        <CardContent className="p-8">
          <div className="flex items-center justify-center mb-6">{slides[currentSlide].icon}</div>

          <h3 className="text-xl font-semibold text-white mb-4 text-center">{slides[currentSlide].title}</h3>

          <p className="text-white/80 text-center mb-6">{slides[currentSlide].description}</p>

          <div className="flex justify-between items-center mb-6">
            <Button variant="ghost" size="sm" onClick={prevSlide} className="text-white hover:bg-white/20">
              <ChevronLeft className="w-4 h-4" />
            </Button>

            <div className="flex space-x-2">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>

            <Button variant="ghost" size="sm" onClick={nextSlide} className="text-white hover:bg-white/20">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="w-full max-w-md mx-auto mt-8 space-y-4">
        <Button
          onClick={() => onNavigate("profile-setup")}
          className="w-full bg-gradient-to-r from-blue-500 to-green-500 hover:from-blue-600 hover:to-green-600 text-white font-semibold py-3 rounded-xl"
        >
          Sign Up
        </Button>

        <Button
          onClick={() => onNavigate("dashboard")}
          variant="outline"
          className="w-full border-white/30 text-white hover:bg-white/10 py-3 rounded-xl"
        >
          Log In
        </Button>
      </div>
    </div>
  )
}
