"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lightbulb, Plus } from "lucide-react"

interface MealRecommendationsProps {
  userProfile: any
  currentNutrition: any
  nutritionDatabase: any
}

export function MealRecommendations({ userProfile, currentNutrition, nutritionDatabase }: MealRecommendationsProps) {
  // Smart meal recommendations based on user goals and current nutrition
  const getRecommendations = () => {
    const recommendations = []

    // If user goal is muscle building and protein is low
    if (userProfile.goal === "build-muscle" && currentNutrition.protein < 100) {
      recommendations.push({
        type: "High Protein",
        reason: "Boost muscle building",
        meals: nutritionDatabase.lunch.filter((meal: any) => meal.protein > 30),
      })
    }

    // If user goal is weight loss and calories are high
    if (userProfile.goal === "lose-weight" && currentNutrition.calories > 1500) {
      recommendations.push({
        type: "Low Calorie",
        reason: "Support weight loss",
        meals: [...nutritionDatabase.lunch, ...nutritionDatabase.dinner].filter((meal: any) => meal.calories < 400),
      })
    }

    // If fiber is low
    if (currentNutrition.fiber < 15) {
      recommendations.push({
        type: "High Fiber",
        reason: "Improve digestion",
        meals: Object.values(nutritionDatabase)
          .flat()
          .filter((meal: any) => meal.fiber > 8),
      })
    }

    return recommendations.slice(0, 2) // Limit to 2 recommendations
  }

  const recommendations = getRecommendations()

  if (recommendations.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <Lightbulb className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Great nutrition choices!</h3>
          <p className="text-gray-600">You're on track with your nutrition goals. Keep it up!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center">
        <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
        Recommended for You
      </h3>

      {recommendations.map((rec, index) => (
        <Card key={index}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center justify-between">
              <span>{rec.type} Options</span>
              <Badge variant="outline">{rec.reason}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {rec.meals.slice(0, 2).map((meal: any) => (
              <div key={meal.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <img
                    src={meal.image || "/placeholder.svg"}
                    alt={meal.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-medium text-sm">{meal.name}</h4>
                    <div className="text-xs text-gray-600">
                      {meal.calories} cal • {meal.protein}g protein
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
