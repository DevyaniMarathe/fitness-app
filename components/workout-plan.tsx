"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Play, Clock, Target, Zap, Calendar, Settings } from "lucide-react"
import { WorkoutVideoPlayer } from "@/components/workout-video-player"
import { WorkoutAPI } from "@/services/workout-api"
import { useAuth } from "@/contexts/auth-context"

interface WorkoutPlanProps {
  onNavigate: (screen: string) => void
  userProfile: any
}

export function WorkoutPlanComponent({ onNavigate, userProfile }: WorkoutPlanProps) {
  const { user } = useAuth()
  const [isHomeWorkout, setIsHomeWorkout] = useState(true)
  const [currentDay, setCurrentDay] = useState("monday")
  const [workoutPlan, setWorkoutPlan] = useState<any | null>(null)
  const [currentExercise, setCurrentExercise] = useState<any | null>(null)
  const [showVideoPlayer, setShowVideoPlayer] = useState(false)
  const [workoutInProgress, setWorkoutInProgress] = useState(false)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWorkoutPlan()
  }, [user])

  const loadWorkoutPlan = async () => {
    if (!user) return

    try {
      setLoading(true)
      let plan = await WorkoutAPI.getUserWorkoutPlan(user.id)

      if (!plan) {
        // Generate new plan if none exists
        plan = await WorkoutAPI.generateWorkoutPlan({
          userId: user.id,
          fitnessGoal: userProfile.goal || "stay-fit",
          fitnessLevel: "beginner", // Could be determined from user profile
          workoutPreference: userProfile.workoutPreference || "home",
          focusAreas: userProfile.focusAreas || ["full-body"],
          availableTime: 30,
          daysPerWeek: 4,
          equipment: isHomeWorkout ? ["bodyweight", "dumbbells"] : ["barbell", "dumbbells", "machines"],
          injuries: [],
        })
      }

      setWorkoutPlan(plan)
    } catch (error) {
      console.error("Error loading workout plan:", error)
    } finally {
      setLoading(false)
    }
  }

  const startExercise = (exercise: any) => {
    setCurrentExercise(exercise)
    setShowVideoPlayer(true)
  }

  const completeExercise = () => {
    if (currentExercise) {
      setCompletedExercises((prev) => [...prev, currentExercise.id])
      setShowVideoPlayer(false)
      setCurrentExercise(null)
    }
  }

  const nextExercise = () => {
    if (!workoutPlan || !currentExercise) return

    const todaysWorkout = workoutPlan.weekly_schedule[currentDay]
    const currentIndex = todaysWorkout.exercises.findIndex((ex) => ex.id === currentExercise.id)
    const nextEx = todaysWorkout.exercises[currentIndex + 1]

    if (nextEx) {
      setCurrentExercise(nextEx)
    } else {
      completeExercise()
    }
  }

  const startWorkout = () => {
    setWorkoutInProgress(true)
    setCompletedExercises([])
    const todaysWorkout = workoutPlan?.weekly_schedule[currentDay]
    if (todaysWorkout?.exercises.length) {
      startExercise(todaysWorkout.exercises[0])
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case "beginner":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-6 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your personalized workout plan...</p>
        </div>
      </div>
    )
  }

  if (showVideoPlayer && currentExercise) {
    return (
      <div className="min-h-screen p-6 pt-20">
        <div className="max-w-4xl mx-auto">
          <WorkoutVideoPlayer
            video={{
              id: currentExercise.id,
              title: currentExercise.name,
              duration: currentExercise.duration || 3,
              difficulty: currentExercise.difficulty,
              equipment: currentExercise.equipment,
              bodyParts: currentExercise.bodyParts,
              videoUrl: currentExercise.videoUrl || "/placeholder-video.mp4",
              thumbnailUrl: currentExercise.thumbnailUrl || "/placeholder.svg?height=200&width=300",
              instructions: currentExercise.instructions,
              tips: currentExercise.tips,
            }}
            onComplete={completeExercise}
            onNext={nextExercise}
          />
        </div>
      </div>
    )
  }

  if (!workoutPlan) {
    return (
      <div className="min-h-screen p-6 pt-20 flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <Target className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Workout Plan Found</h3>
            <p className="text-gray-600 mb-4">Let's create a personalized workout plan for you!</p>
            <Button onClick={loadWorkoutPlan} className="w-full">
              Generate Workout Plan
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const todaysWorkout = workoutPlan.weekly_schedule[currentDay]
  const workoutProgress = todaysWorkout ? (completedExercises.length / todaysWorkout.exercises.length) * 100 : 0

  return (
    <div className="min-h-screen p-6 pt-20">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Workout Plan</h1>
            <p className="text-gray-600 dark:text-gray-300">{workoutPlan.name}</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Label htmlFor="workout-type">Home</Label>
              <Switch
                id="workout-type"
                checked={!isHomeWorkout}
                onCheckedChange={(checked) => setIsHomeWorkout(!checked)}
              />
              <Label htmlFor="workout-type">Gym</Label>
            </div>
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Customize
            </Button>
          </div>
        </div>

        {/* Plan Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{workoutPlan.sessions_per_week}</div>
              <div className="text-sm text-gray-600">Days per week</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{todaysWorkout?.total_duration || 30}</div>
              <div className="text-sm text-gray-600">Minutes per session</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <Zap className="w-8 h-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold">{Math.round((todaysWorkout?.exercises.reduce((sum, ex) => sum + (ex.calories_burned || 8), 0)) || 120)}</div>
              <div className="text-sm text-gray-600">Calories burned</div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Schedule */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {Object.entries(workoutPlan.weekly_schedule).map(([day, workout]) => (
                <div
                  key={day}
                  className={`p-3 rounded-lg text-center cursor-pointer transition-all ${
                    currentDay === day ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                  }`}
                  onClick={() => setCurrentDay(day)}
                >
                  <div className="text-xs font-medium capitalize mb-1">{day.slice(0, 3)}</div>
                  <div className="text-xs text-gray-600">{workout.focus_area}</div>
                  <div className="w-6 h-6 rounded-full bg-blue-500 mx-auto mt-2 flex items-center justify-center">
                    <span className="text-xs text-white">{workout.exercises.length}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Workout */}
        {todaysWorkout && (
          <Card className="mb-6">
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center">
                  <Target className="w-6 h-6 mr-2" />
                  {todaysWorkout.focus_area} Workout
                </CardTitle>
                <Badge className="bg-blue-100 text-blue-800">{todaysWorkout.focus_area}</Badge>
              </div>
              {workoutInProgress && (
                <div className="mt-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>
                      {completedExercises.length}/{todaysWorkout.exercises.length} exercises
                    </span>
                  </div>
                  <Progress value={workoutProgress} className="h-2" />
                </div>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todaysWorkout.exercises.map((exercise: any, index: number) => (
                  <Card
                    key={exercise.id}
                    className={`border-l-4 ${
                      completedExercises.includes(exercise.id) ? "border-l-green-500 bg-green-50" : "border-l-blue-500"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <img
                          src={exercise.thumbnailUrl || "/placeholder.svg"}
                          alt={exercise.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{exercise.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{exercise.bodyParts.join(", ")}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            {exercise.duration && (
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {exercise.duration} min
                              </div>
                            )}
                            {exercise.reps && (
                              <span>
                                {exercise.sets} sets × {exercise.reps} reps
                              </span>
                            )}
                            <Badge className={getDifficultyColor(exercise.difficulty)}>{exercise.difficulty}</Badge>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                          <Button
                            size="sm"
                            onClick={() => startExercise(exercise)}
                            disabled={completedExercises.includes(exercise.id)}
                          >
                            <Play className="w-4 h-4 mr-1" />
                            {completedExercises.includes(exercise.id) ? "Completed" : "Start"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Start Workout Button */}
        {todaysWorkout && !workoutInProgress && (
          <Button
            className="w-full h-14 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-lg font-semibold"
            onClick={startWorkout}
          >
            <Play className="w-6 h-6 mr-2" />
            Start Full Workout
          </Button>
        )}

        {workoutInProgress && workoutProgress === 100 && (
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold text-green-800 mb-2">Workout Complete!</h3>
              <p className="text-green-700 mb-4">
                Great job! You've completed today's workout and burned approximately {Math.round(todaysWorkout.exercises.reduce((sum, ex) => sum + (ex.calories_burned || 8), 0))}{" "}
                calories.
              </p>
              <Button
                onClick={() => {
                  setWorkoutInProgress(false)
                  setCompletedExercises([])
                }}
                className="bg-green-600 hover:bg-green-700"
              >
                Finish Workout
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

export { WorkoutPlanComponent as WorkoutPlan }
