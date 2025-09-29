// Mock implementation for demo purposes
// In production, this would use Supabase or another database

export interface WorkoutPlanRequest {
  userId: string
  fitnessGoal: string
  fitnessLevel: string
  workoutPreference: string
  focusAreas: string[]
  availableTime: number
  daysPerWeek: number
  equipment: string[]
  injuries: string[]
}

export interface Exercise {
  id: string
  name: string
  duration?: number
  sets?: number
  reps?: number
  difficulty: string
  equipment: string[]
  bodyParts: string[]
  videoUrl?: string
  thumbnailUrl?: string
  instructions: string[]
  tips: string[]
  calories_burned?: number
}

export interface WorkoutDay {
  day: string
  exercises: Exercise[]
  total_duration: number
  focus_area: string
}

export interface WorkoutPlan {
  id: string
  name: string
  description: string
  sessions_per_week: number
  weekly_schedule: { [key: string]: WorkoutDay }
  created_at: string
  user_id: string
}

export class WorkoutAPI {
  static async getUserWorkoutPlan(userId: string): Promise<WorkoutPlan | null> {
    try {
      // Mock implementation using localStorage
      await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API delay
      
      const storedPlans = localStorage.getItem('workout-plans')
      if (!storedPlans) return null
      
      const plans = JSON.parse(storedPlans)
      const userPlan = plans.find((plan: WorkoutPlan) => plan.user_id === userId)
      
      return userPlan || null
    } catch (error) {
      console.error('Error in getUserWorkoutPlan:', error)
      return null
    }
  }

  static async generateWorkoutPlan(request: WorkoutPlanRequest): Promise<WorkoutPlan> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const exercises = this.getMockExercises(request.equipment, request.focusAreas)
    const weeklySchedule = this.generateWeeklySchedule(exercises, request.daysPerWeek, request.availableTime)
    
    const workoutPlan: WorkoutPlan = {
      id: `plan_${Date.now()}`,
      name: `${request.fitnessGoal.replace('-', ' ').toUpperCase()} Plan`,
      description: `A ${request.fitnessLevel} level ${request.workoutPreference} workout plan`,
      sessions_per_week: request.daysPerWeek,
      weekly_schedule: weeklySchedule,
      created_at: new Date().toISOString(),
      user_id: request.userId
    }

    // Store in localStorage (mock database)
    try {
      const existingPlans = JSON.parse(localStorage.getItem('workout-plans') || '[]')
      existingPlans.push(workoutPlan)
      localStorage.setItem('workout-plans', JSON.stringify(existingPlans))
      
      return workoutPlan
    } catch (error) {
      console.error('Error in generateWorkoutPlan:', error)
      return workoutPlan
    }
  }

  private static getMockExercises(equipment: string[], focusAreas: string[]): Exercise[] {
    const allExercises: Exercise[] = [
      {
        id: 'ex1',
        name: 'Push-ups',
        duration: 3,
        sets: 3,
        reps: 12,
        difficulty: 'beginner',
        equipment: ['bodyweight'],
        bodyParts: ['chest', 'shoulders', 'triceps'],
        instructions: [
          'Start in a plank position with hands shoulder-width apart',
          'Lower your body until chest nearly touches the floor',
          'Push back up to starting position',
          'Keep your body in a straight line throughout'
        ],
        tips: [
          'Keep core engaged throughout the movement',
          'Don\'t let hips sag or pike up',
          'Control the descent and ascent'
        ],
        calories_burned: 8
      },
      {
        id: 'ex2',
        name: 'Squats',
        duration: 4,
        sets: 3,
        reps: 15,
        difficulty: 'beginner',
        equipment: ['bodyweight'],
        bodyParts: ['quadriceps', 'glutes', 'hamstrings'],
        instructions: [
          'Stand with feet shoulder-width apart',
          'Lower your body as if sitting back into a chair',
          'Keep chest up and knees behind toes',
          'Return to starting position'
        ],
        tips: [
          'Keep weight on your heels',
          'Don\'t let knees cave inward',
          'Go as low as comfortable while maintaining form'
        ],
        calories_burned: 10
      },
      {
        id: 'ex3',
        name: 'Plank',
        duration: 2,
        difficulty: 'beginner',
        equipment: ['bodyweight'],
        bodyParts: ['core', 'shoulders'],
        instructions: [
          'Start in a push-up position',
          'Hold your body in a straight line',
          'Keep core tight and breathing steady',
          'Hold for specified time'
        ],
        tips: [
          'Don\'t let hips sag or pike up',
          'Keep shoulders over elbows',
          'Breathe normally throughout'
        ],
        calories_burned: 5
      },
      {
        id: 'ex4',
        name: 'Jumping Jacks',
        duration: 3,
        sets: 3,
        reps: 20,
        difficulty: 'beginner',
        equipment: ['bodyweight'],
        bodyParts: ['full-body'],
        instructions: [
          'Start with feet together and arms at sides',
          'Jump while spreading legs shoulder-width apart',
          'Simultaneously raise arms overhead',
          'Jump back to starting position'
        ],
        tips: [
          'Land softly on the balls of your feet',
          'Keep core engaged',
          'Maintain a steady rhythm'
        ],
        calories_burned: 12
      },
      {
        id: 'ex5',
        name: 'Dumbbell Bicep Curls',
        duration: 3,
        sets: 3,
        reps: 12,
        difficulty: 'intermediate',
        equipment: ['dumbbells'],
        bodyParts: ['biceps'],
        instructions: [
          'Stand with dumbbells at your sides',
          'Keep elbows close to your torso',
          'Curl weights up towards shoulders',
          'Lower with control to starting position'
        ],
        tips: [
          'Don\'t swing the weights',
          'Focus on controlled movement',
          'Keep core stable'
        ],
        calories_burned: 6
      }
    ]

    // Filter exercises based on equipment and focus areas
    return allExercises.filter(exercise => 
      exercise.equipment.some(eq => equipment.includes(eq)) &&
      (focusAreas.includes('full-body') || exercise.bodyParts.some(part => 
        focusAreas.some(focus => part.toLowerCase().includes(focus.toLowerCase()))
      ))
    )
  }

  private static generateWeeklySchedule(exercises: Exercise[], daysPerWeek: number, availableTime: number): { [key: string]: WorkoutDay } {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    const workoutDays = days.slice(0, daysPerWeek)
    const schedule: { [key: string]: WorkoutDay } = {}

    workoutDays.forEach((day, index) => {
      const dayExercises = this.selectExercisesForDay(exercises, availableTime, index)
      const totalDuration = dayExercises.reduce((sum, ex) => sum + (ex.duration || 3), 0)
      
      schedule[day] = {
        day,
        exercises: dayExercises,
        total_duration: totalDuration,
        focus_area: index % 2 === 0 ? 'upper-body' : 'lower-body'
      }
    })

    return schedule
  }

  private static selectExercisesForDay(exercises: Exercise[], availableTime: number, dayIndex: number): Exercise[] {
    const selectedExercises: Exercise[] = []
    let totalTime = 0
    const shuffled = [...exercises].sort(() => Math.random() - 0.5)

    for (const exercise of shuffled) {
      if (totalTime + (exercise.duration || 3) <= availableTime && selectedExercises.length < 6) {
        selectedExercises.push({
          ...exercise,
          id: `${exercise.id}_${dayIndex}_${Date.now()}`
        })
        totalTime += exercise.duration || 3
      }
    }

    return selectedExercises
  }

  static async saveWorkoutProgress(userId: string, exerciseId: string, completed: boolean) {
    try {
      // Mock implementation using localStorage
      await new Promise(resolve => setTimeout(resolve, 100)) // Simulate API delay
      
      const progressKey = 'workout-progress'
      const existingProgress = JSON.parse(localStorage.getItem(progressKey) || '[]')
      
      const progressEntry = {
        user_id: userId,
        exercise_id: exerciseId,
        completed,
        completed_at: completed ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      }
      
      // Find existing entry or add new one
      const existingIndex = existingProgress.findIndex(
        (entry: any) => entry.user_id === userId && entry.exercise_id === exerciseId
      )
      
      if (existingIndex >= 0) {
        existingProgress[existingIndex] = progressEntry
      } else {
        existingProgress.push(progressEntry)
      }
      
      localStorage.setItem(progressKey, JSON.stringify(existingProgress))
    } catch (error) {
      console.error('Error in saveWorkoutProgress:', error)
    }
  }
}
