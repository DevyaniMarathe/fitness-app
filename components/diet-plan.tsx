"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Edit, ChevronDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { NutritionAnalysis } from "@/components/nutrition-analysis"

interface DietPlanProps {
  onNavigate: (screen: string) => void
}

export function DietPlan({ onNavigate }: DietPlanProps) {
  const [dietType, setDietType] = useState("veg")
  const [checkedMeals, setCheckedMeals] = useState<string[]>([])

  const nutritionDatabase = {
    breakfast: [
      {
        id: "oatmeal-berries",
        name: "Steel Cut Oatmeal with Mixed Berries",
        calories: 320,
        protein: 12,
        fat: 8,
        carbs: 45,
        fiber: 8,
        sugar: 12,
        sodium: 5,
        cholesterol: 0,
        vitamins: {
          vitaminC: 15,
          vitaminA: 2,
          iron: 15,
          calcium: 8,
        },
        ingredients: ["Steel cut oats (1/2 cup)", "Mixed berries (1/2 cup)", "Almond milk (1 cup)", "Honey (1 tbsp)"],
        allergens: ["May contain gluten"],
        dietaryInfo: ["Vegetarian", "Gluten-Free Option"],
        prepTime: "15 minutes",
        servingSize: "1 bowl",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: "green-smoothie",
        name: "Protein Green Smoothie",
        calories: 280,
        protein: 25,
        fat: 8,
        carbs: 35,
        fiber: 6,
        sugar: 22,
        sodium: 120,
        cholesterol: 0,
        vitamins: {
          vitaminC: 80,
          vitaminA: 45,
          iron: 20,
          calcium: 25,
        },
        ingredients: [
          "Spinach (2 cups)",
          "Banana (1 medium)",
          "Protein powder (1 scoop)",
          "Almond butter (1 tbsp)",
          "Coconut water (1 cup)",
        ],
        allergens: ["Tree nuts"],
        dietaryInfo: ["Vegan", "Gluten-Free"],
        prepTime: "5 minutes",
        servingSize: "16 oz",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: "avocado-toast",
        name: "Avocado Toast with Poached Egg",
        calories: 380,
        protein: 18,
        fat: 22,
        carbs: 28,
        fiber: 12,
        sugar: 3,
        sodium: 420,
        cholesterol: 186,
        vitamins: {
          vitaminC: 12,
          vitaminA: 8,
          iron: 12,
          calcium: 6,
        },
        ingredients: [
          "Whole grain bread (2 slices)",
          "Avocado (1 medium)",
          "Eggs (2 large)",
          "Cherry tomatoes (1/4 cup)",
          "Everything seasoning",
        ],
        allergens: ["Gluten", "Eggs"],
        dietaryInfo: ["Vegetarian"],
        prepTime: "10 minutes",
        servingSize: "2 slices",
        image: "/placeholder.svg?height=80&width=80",
      },
    ],
    lunch: [
      {
        id: "quinoa-bowl",
        name: "Mediterranean Quinoa Power Bowl",
        calories: 520,
        protein: 22,
        fat: 18,
        carbs: 65,
        fiber: 12,
        sugar: 8,
        sodium: 680,
        cholesterol: 15,
        vitamins: {
          vitaminC: 35,
          vitaminA: 25,
          iron: 25,
          calcium: 15,
        },
        ingredients: [
          "Quinoa (1 cup cooked)",
          "Chickpeas (1/2 cup)",
          "Cucumber (1/2 cup)",
          "Cherry tomatoes (1/2 cup)",
          "Feta cheese (2 oz)",
          "Olive oil dressing (2 tbsp)",
        ],
        allergens: ["Dairy"],
        dietaryInfo: ["Vegetarian", "Gluten-Free"],
        prepTime: "20 minutes",
        servingSize: "1 large bowl",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: "chicken-salad",
        name: "Grilled Chicken Caesar Salad",
        calories: 450,
        protein: 35,
        fat: 28,
        carbs: 15,
        fiber: 4,
        sugar: 6,
        sodium: 890,
        cholesterol: 95,
        vitamins: {
          vitaminC: 20,
          vitaminA: 40,
          iron: 15,
          calcium: 20,
        },
        ingredients: [
          "Grilled chicken breast (6 oz)",
          "Romaine lettuce (3 cups)",
          "Parmesan cheese (1 oz)",
          "Caesar dressing (2 tbsp)",
          "Croutons (1/4 cup)",
        ],
        allergens: ["Dairy", "Gluten"],
        dietaryInfo: ["High Protein"],
        prepTime: "15 minutes",
        servingSize: "1 large salad",
        image: "/placeholder.svg?height=80&width=80",
      },
    ],
    dinner: [
      {
        id: "salmon-vegetables",
        name: "Baked Salmon with Roasted Vegetables",
        calories: 480,
        protein: 42,
        fat: 22,
        carbs: 25,
        fiber: 8,
        sugar: 12,
        sodium: 420,
        cholesterol: 85,
        vitamins: {
          vitaminC: 45,
          vitaminA: 60,
          iron: 12,
          calcium: 8,
        },
        ingredients: [
          "Salmon fillet (6 oz)",
          "Broccoli (1 cup)",
          "Sweet potato (1 medium)",
          "Olive oil (1 tbsp)",
          "Lemon (1/2)",
          "Herbs and spices",
        ],
        allergens: ["Fish"],
        dietaryInfo: ["High Protein", "Omega-3 Rich", "Gluten-Free"],
        prepTime: "25 minutes",
        servingSize: "1 fillet + vegetables",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: "lentil-curry",
        name: "Red Lentil Curry with Brown Rice",
        calories: 420,
        protein: 18,
        fat: 12,
        carbs: 58,
        fiber: 16,
        sugar: 8,
        sodium: 650,
        cholesterol: 0,
        vitamins: {
          vitaminC: 25,
          vitaminA: 30,
          iron: 35,
          calcium: 12,
        },
        ingredients: [
          "Red lentils (1 cup cooked)",
          "Brown rice (3/4 cup cooked)",
          "Coconut milk (1/2 cup)",
          "Tomatoes (1/2 cup)",
          "Curry spices",
          "Spinach (1 cup)",
        ],
        allergens: [],
        dietaryInfo: ["Vegan", "Gluten-Free", "High Fiber"],
        prepTime: "30 minutes",
        servingSize: "1.5 cups",
        image: "/placeholder.svg?height=80&width=80",
      },
    ],
    snacks: [
      {
        id: "greek-yogurt-berries",
        name: "Greek Yogurt with Berries & Granola",
        calories: 220,
        protein: 15,
        fat: 8,
        carbs: 28,
        fiber: 4,
        sugar: 18,
        sodium: 65,
        cholesterol: 10,
        vitamins: {
          vitaminC: 25,
          vitaminA: 5,
          iron: 6,
          calcium: 20,
        },
        ingredients: ["Greek yogurt (3/4 cup)", "Mixed berries (1/2 cup)", "Granola (2 tbsp)", "Honey (1 tsp)"],
        allergens: ["Dairy", "May contain nuts"],
        dietaryInfo: ["Vegetarian", "Probiotic"],
        prepTime: "2 minutes",
        servingSize: "1 cup",
        image: "/placeholder.svg?height=80&width=80",
      },
      {
        id: "almond-apple",
        name: "Apple Slices with Almond Butter",
        calories: 190,
        protein: 6,
        fat: 12,
        carbs: 20,
        fiber: 6,
        sugar: 14,
        sodium: 2,
        cholesterol: 0,
        vitamins: {
          vitaminC: 8,
          vitaminA: 2,
          iron: 4,
          calcium: 6,
        },
        ingredients: ["Apple (1 medium)", "Almond butter (2 tbsp)", "Cinnamon (pinch)"],
        allergens: ["Tree nuts"],
        dietaryInfo: ["Vegan", "Gluten-Free"],
        prepTime: "2 minutes",
        servingSize: "1 apple + 2 tbsp",
        image: "/placeholder.svg?height=80&width=80",
      },
    ],
  }

  const toggleMealCheck = (mealId: string) => {
    setCheckedMeals((prev) => (prev.includes(mealId) ? prev.filter((id) => id !== mealId) : [...prev, mealId]))
  }

  const MealCard = ({ meal, mealType }: { meal: any; mealType: string }) => {
    const [showDetails, setShowDetails] = useState(false)

    return (
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-start space-x-4">
            <img
              src={meal.image || "/placeholder.svg"}
              alt={meal.name}
              className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg leading-tight">{meal.name}</h3>
                <div className="flex items-center space-x-2 ml-2">
                  <Checkbox checked={checkedMeals.includes(meal.id)} onCheckedChange={() => toggleMealCheck(meal.id)} />
                  <span className="text-sm text-gray-500 whitespace-nowrap">Eaten</span>
                </div>
              </div>

              {/* Basic nutrition info */}
              <div className="grid grid-cols-4 gap-2 text-sm mb-3">
                <div className="text-center p-2 bg-orange-50 rounded">
                  <div className="font-semibold text-orange-600">{meal.calories}</div>
                  <div className="text-xs text-gray-600">Calories</div>
                </div>
                <div className="text-center p-2 bg-blue-50 rounded">
                  <div className="font-semibold text-blue-600">{meal.protein}g</div>
                  <div className="text-xs text-gray-600">Protein</div>
                </div>
                <div className="text-center p-2 bg-green-50 rounded">
                  <div className="font-semibold text-green-600">{meal.carbs}g</div>
                  <div className="text-xs text-gray-600">Carbs</div>
                </div>
                <div className="text-center p-2 bg-purple-50 rounded">
                  <div className="font-semibold text-purple-600">{meal.fat}g</div>
                  <div className="text-xs text-gray-600">Fat</div>
                </div>
              </div>

              {/* Dietary badges */}
              <div className="flex flex-wrap gap-1 mb-2">
                {meal.dietaryInfo.map((info: string, index: number) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {info}
                  </Badge>
                ))}
              </div>

              {/* Prep time and serving */}
              <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                <span>⏱️ {meal.prepTime}</span>
                <span>🍽️ {meal.servingSize}</span>
              </div>

              {/* Toggle details button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDetails(!showDetails)}
                className="text-blue-600 hover:text-blue-700 p-0 h-auto"
              >
                {showDetails ? "Hide Details" : "Show Details"}
                <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showDetails ? "rotate-180" : ""}`} />
              </Button>

              {/* Detailed nutrition info */}
              {showDetails && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-3">
                  {/* Additional macros */}
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Fiber:</span>
                      <span className="font-semibold ml-1">{meal.fiber}g</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sugar:</span>
                      <span className="font-semibold ml-1">{meal.sugar}g</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sodium:</span>
                      <span className="font-semibold ml-1">{meal.sodium}mg</span>
                    </div>
                  </div>

                  {/* Vitamins */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Vitamins & Minerals (% Daily Value)</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex justify-between">
                        <span>Vitamin C:</span>
                        <span className="font-semibold">{meal.vitamins.vitaminC}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vitamin A:</span>
                        <span className="font-semibold">{meal.vitamins.vitaminA}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Iron:</span>
                        <span className="font-semibold">{meal.vitamins.iron}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Calcium:</span>
                        <span className="font-semibold">{meal.vitamins.calcium}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Ingredients */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Ingredients</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {meal.ingredients.map((ingredient: string, index: number) => (
                        <li key={index} className="flex items-start">
                          <span className="text-blue-500 mr-2">•</span>
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Allergens */}
                  {meal.allergens.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2 text-red-600">⚠️ Allergens</h4>
                      <div className="flex flex-wrap gap-1">
                        {meal.allergens.map((allergen: string, index: number) => (
                          <Badge key={index} variant="destructive" className="text-xs">
                            {allergen}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Diet Plan</h1>
            <p className="text-gray-600 dark:text-gray-300">Your personalized meal plan</p>
          </div>
          <Select value={dietType} onValueChange={setDietType}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="veg">Veg</SelectItem>
              <SelectItem value="non-veg">Non-Veg</SelectItem>
              <SelectItem value="vegan">Vegan</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="breakfast" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="breakfast">Breakfast</TabsTrigger>
            <TabsTrigger value="lunch">Lunch</TabsTrigger>
            <TabsTrigger value="dinner">Dinner</TabsTrigger>
            <TabsTrigger value="snacks">Snacks</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="breakfast" className="mt-6">
            <div className="space-y-4">
              {nutritionDatabase.breakfast.map((meal) => (
                <MealCard key={meal.id} meal={meal} mealType="breakfast" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="lunch" className="mt-6">
            <div className="space-y-4">
              {nutritionDatabase.lunch.map((meal) => (
                <MealCard key={meal.id} meal={meal} mealType="lunch" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dinner" className="mt-6">
            <div className="space-y-4">
              {nutritionDatabase.dinner.map((meal) => (
                <MealCard key={meal.id} meal={meal} mealType="dinner" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="snacks" className="mt-6">
            <div className="space-y-4">
              {nutritionDatabase.snacks.map((meal) => (
                <MealCard key={meal.id} meal={meal} mealType="snacks" />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="mt-6">
            <NutritionAnalysis consumedMeals={checkedMeals} nutritionDatabase={nutritionDatabase} />
          </TabsContent>
        </Tabs>

        <Button
          className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg bg-gradient-to-r from-blue-500 to-green-500"
          onClick={() => {}}
        >
          <Edit className="w-6 h-6" />
        </Button>
      </div>
    </div>
  )
}
