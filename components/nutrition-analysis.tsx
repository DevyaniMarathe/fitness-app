"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart3, Target, TrendingUp, AlertCircle } from "lucide-react"

interface NutritionAnalysisProps {
  consumedMeals: string[]
  nutritionDatabase: any
}

export function NutritionAnalysis({ consumedMeals, nutritionDatabase }: NutritionAnalysisProps) {
  // Calculate total nutrition from consumed meals
  const calculateTotalNutrition = () => {
    const totals = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
      fiber: 0,
      sugar: 0,
      sodium: 0,
      vitamins: {
        vitaminC: 0,
        vitaminA: 0,
        iron: 0,
        calcium: 0,
      },
    }

    // Find consumed meals across all meal types
    Object.values(nutritionDatabase)
      .flat()
      .forEach((meal: any) => {
        if (consumedMeals.includes(meal.id)) {
          totals.calories += meal.calories
          totals.protein += meal.protein
          totals.carbs += meal.carbs
          totals.fat += meal.fat
          totals.fiber += meal.fiber
          totals.sugar += meal.sugar
          totals.sodium += meal.sodium
          totals.vitamins.vitaminC += meal.vitamins.vitaminC
          totals.vitamins.vitaminA += meal.vitamins.vitaminA
          totals.vitamins.iron += meal.vitamins.iron
          totals.vitamins.calcium += meal.vitamins.calcium
        }
      })

    return totals
  }

  // Daily targets (these could be personalized based on user profile)
  const dailyTargets = {
    calories: 2000,
    protein: 150, // grams
    carbs: 250, // grams
    fat: 67, // grams
    fiber: 25, // grams
    sodium: 2300, // mg
    vitamins: {
      vitaminC: 100, // % DV
      vitaminA: 100, // % DV
      iron: 100, // % DV
      calcium: 100, // % DV
    },
  }

  const totals = calculateTotalNutrition()

  const getProgressColor = (current: number, target: number) => {
    const percentage = (current / target) * 100
    if (percentage < 50) return "bg-red-500"
    if (percentage < 80) return "bg-yellow-500"
    if (percentage <= 110) return "bg-green-500"
    return "bg-orange-500" // Over target
  }

  const getProgressStatus = (current: number, target: number) => {
    const percentage = (current / target) * 100
    if (percentage < 50) return "Low"
    if (percentage < 80) return "Below Target"
    if (percentage <= 110) return "On Track"
    return "Over Target"
  }

  return (
    <div className="space-y-6">
      {/* Daily Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{totals.calories}</div>
            <div className="text-sm text-gray-600">/ {dailyTargets.calories}</div>
            <div className="text-xs text-gray-500 mt-1">Calories</div>
            <Progress value={(totals.calories / dailyTargets.calories) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{totals.protein}g</div>
            <div className="text-sm text-gray-600">/ {dailyTargets.protein}g</div>
            <div className="text-xs text-gray-500 mt-1">Protein</div>
            <Progress value={(totals.protein / dailyTargets.protein) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{totals.carbs}g</div>
            <div className="text-sm text-gray-600">/ {dailyTargets.carbs}g</div>
            <div className="text-xs text-gray-500 mt-1">Carbs</div>
            <Progress value={(totals.carbs / dailyTargets.carbs) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{totals.fat}g</div>
            <div className="text-sm text-gray-600">/ {dailyTargets.fat}g</div>
            <div className="text-xs text-gray-500 mt-1">Fat</div>
            <Progress value={(totals.fat / dailyTargets.fat) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analysis */}
      <Tabs defaultValue="macros" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="macros">Macros</TabsTrigger>
          <TabsTrigger value="vitamins">Vitamins</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="macros" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Macronutrient Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Protein */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Protein</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">
                      {totals.protein}g / {dailyTargets.protein}g
                    </span>
                    <Badge variant={totals.protein >= dailyTargets.protein * 0.8 ? "default" : "secondary"}>
                      {getProgressStatus(totals.protein, dailyTargets.protein)}
                    </Badge>
                  </div>
                </div>
                <Progress value={(totals.protein / dailyTargets.protein) * 100} className="h-3" />
              </div>

              {/* Carbohydrates */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Carbohydrates</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">
                      {totals.carbs}g / {dailyTargets.carbs}g
                    </span>
                    <Badge variant={totals.carbs >= dailyTargets.carbs * 0.8 ? "default" : "secondary"}>
                      {getProgressStatus(totals.carbs, dailyTargets.carbs)}
                    </Badge>
                  </div>
                </div>
                <Progress value={(totals.carbs / dailyTargets.carbs) * 100} className="h-3" />
              </div>

              {/* Fat */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Fat</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">
                      {totals.fat}g / {dailyTargets.fat}g
                    </span>
                    <Badge variant={totals.fat >= dailyTargets.fat * 0.8 ? "default" : "secondary"}>
                      {getProgressStatus(totals.fat, dailyTargets.fat)}
                    </Badge>
                  </div>
                </div>
                <Progress value={(totals.fat / dailyTargets.fat) * 100} className="h-3" />
              </div>

              {/* Fiber */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Fiber</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">
                      {totals.fiber}g / {dailyTargets.fiber}g
                    </span>
                    <Badge variant={totals.fiber >= dailyTargets.fiber * 0.8 ? "default" : "secondary"}>
                      {getProgressStatus(totals.fiber, dailyTargets.fiber)}
                    </Badge>
                  </div>
                </div>
                <Progress value={(totals.fiber / dailyTargets.fiber) * 100} className="h-3" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vitamins" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Vitamins & Minerals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(totals.vitamins).map(([vitamin, value]) => {
                const target = dailyTargets.vitamins[vitamin as keyof typeof dailyTargets.vitamins]
                const vitaminNames = {
                  vitaminC: "Vitamin C",
                  vitaminA: "Vitamin A",
                  iron: "Iron",
                  calcium: "Calcium",
                }

                return (
                  <div key={vitamin} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{vitaminNames[vitamin as keyof typeof vitaminNames]}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm">
                          {value}% / {target}%
                        </span>
                        <Badge variant={value >= target * 0.8 ? "default" : "secondary"}>
                          {getProgressStatus(value, target)}
                        </Badge>
                      </div>
                    </div>
                    <Progress value={(value / target) * 100} className="h-3" />
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Nutritional Insights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Recommendations based on current intake */}
              <div className="space-y-3">
                {totals.protein < dailyTargets.protein * 0.8 && (
                  <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-blue-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Increase Protein Intake</h4>
                      <p className="text-sm text-blue-700">
                        You need {(dailyTargets.protein - totals.protein).toFixed(0)}g more protein. Try adding Greek
                        yogurt, lean meats, or protein powder.
                      </p>
                    </div>
                  </div>
                )}

                {totals.fiber < dailyTargets.fiber * 0.6 && (
                  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-900">Add More Fiber</h4>
                      <p className="text-sm text-green-700">
                        Include more vegetables, fruits, and whole grains to reach your fiber goal.
                      </p>
                    </div>
                  </div>
                )}

                {totals.vitamins.vitaminC < dailyTargets.vitamins.vitaminC * 0.7 && (
                  <div className="flex items-start space-x-3 p-3 bg-orange-50 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-orange-900">Boost Vitamin C</h4>
                      <p className="text-sm text-orange-700">
                        Add citrus fruits, berries, or bell peppers to increase your Vitamin C intake.
                      </p>
                    </div>
                  </div>
                )}

                {totals.sodium > dailyTargets.sodium * 0.8 && (
                  <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-red-900">Watch Sodium Intake</h4>
                      <p className="text-sm text-red-700">
                        Your sodium intake is getting high. Consider reducing processed foods and adding more fresh
                        ingredients.
                      </p>
                    </div>
                  </div>
                )}

                {/* Positive feedback */}
                {totals.protein >= dailyTargets.protein * 0.8 && totals.fiber >= dailyTargets.fiber * 0.8 && (
                  <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-green-500 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-green-900">Great Job! 🎉</h4>
                      <p className="text-sm text-green-700">
                        You're meeting your protein and fiber goals. Keep up the excellent nutrition choices!
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
